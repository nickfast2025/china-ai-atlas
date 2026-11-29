"""Read public source indexes, published releases and open PR metadata for the atlas."""

import argparse
from datetime import date, datetime, timezone
from html import escape
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit
from urllib.request import build_opener, HTTPRedirectHandler, Request


ROOT = Path(__file__).resolve().parents[1]
CAC = "https://www.cac.gov.cn/2024-04/02/c_1713729983803145.htm"
DEEPSEEK = "https://api-docs.deepseek.com/updates/"
GITHUB = "https://api.github.com/repos/"
PROJECT = "nickfast2025/china-ai-atlas"
# These IDs refer to the original projects in data/atlas.json. Requests never use URLs from PRs.
RELEASES = {24: "QwenLM/Qwen3.8", 25: "PaddlePaddle/Paddle", 384: "PaddlePaddle/PaddleOCR",
            397: "opendatalab/MinerU", 413: "Tencent/ncnn"}
MAX_PAGES = 3
READ_LIMIT = 4 * 1024 * 1024


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def fetch(url):
    headers = {"User-Agent": "China-AI-Atlas-source-monitor/1.0"}
    if url.startswith(GITHUB):
        headers["Accept"] = "application/vnd.github+json"
        token = os.environ.get("GITHUB_TOKEN")
        if token:
            headers["Authorization"] = "Bearer " + token
    with build_opener(NoRedirect).open(Request(url, headers=headers), timeout=18) as response:
        data = response.read(READ_LIMIT + 1)
    if len(data) > READ_LIMIT:
        raise ValueError("Response exceeded size limit")
    return data.decode("utf-8-sig")


class Anchors(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.links = []
        self.href = None
        self.parts = []
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.href = dict(attrs).get("href")
            self.parts = []

    def handle_data(self, text):
        if self.href is not None:
            self.parts.append(text)

    def handle_endtag(self, tag):
        if tag == "a" and self.href is not None:
            self.links.append((self.href, " ".join("".join(self.parts).split())))
            self.href = None


def registry(coverage, read):
    known = date.fromisoformat(coverage["nationalThrough"]).strftime("%Y-%m")
    months = set()
    for href, title in Anchors(read(CAC)).links:
        target = urlsplit(urljoin(CAC, href))
        if target.hostname != "www.cac.gov.cn" or "生成式人工智能服务" not in title or "备案" not in title:
            continue
        if "downloadfile" not in target.path.lower() and not target.path.lower().endswith(".pdf"):
            continue
        match = re.search(r"(20\d\d)年\s*(\d{1,2})月", title)
        if match:
            months.add(date(int(match[1]), int(match[2]), 1).strftime("%Y-%m"))
    if not months or max(months) < known:
        raise ValueError("Attachment index unreadable or older than the atlas coverage")
    newer = sorted(month for month in months if month > known)
    return {"status": "new" if newer else "current", "atlasThrough": known,
            "latestPeriod": max(months), "newPeriods": newer, "url": CAC}


class ChangelogHeadings(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.headings = []
        self.main = False
        self.tag = None
        self.feed(html)
        self.close()

    def handle_starttag(self, tag, attrs):
        if tag == "main":
            self.main = True
        if self.main and tag in ("h2", "h3"):
            self.tag = tag
            self.anchor = dict(attrs).get("id", "")
            self.parts = []

    def handle_data(self, text):
        if self.tag:
            self.parts.append(text)

    def handle_endtag(self, tag):
        if tag == self.tag:
            text = " ".join("".join(self.parts).replace("\u200b", "").split())
            self.headings.append((tag, self.anchor, text))
            self.tag = None
        if tag == "main":
            self.main = False


def deepseek(records, read):
    entry = records[0]
    evidence = urlsplit(entry.get("evidenceUrl", ""))
    known = None
    if evidence.hostname == "api-docs.deepseek.com" and evidence.path.startswith("/news/"):
        known = date.fromisoformat(entry["evidenceDate"]).isoformat()
    releases = {}
    stamp = None
    for tag, anchor, title in ChangelogHeadings(read(DEEPSEEK)).headings:
        if tag == "h2":
            match = re.fullmatch(r"Date:\s*(20\d\d-\d{2}-\d{2})", title, re.IGNORECASE)
            stamp = date.fromisoformat(match[1]).isoformat() if match else None
            continue
        if stamp and title and re.fullmatch(r"[A-Za-z0-9_-]+", anchor):
            releases[(stamp, anchor)] = {"date": stamp, "title": title, "url": DEEPSEEK + "#" + anchor}
    if not releases or (known and max(releases)[0] < known):
        raise ValueError("No dated releases at or after the atlas evidence date")
    newer = [value for (stamp, _), value in sorted(releases.items(), reverse=True) if known and stamp > known]
    return {"status": ("new" if newer else "current") if known else "observed", "atlasThrough": known,
            "latestDate": max(releases)[0], "newReleases": newer, "url": DEEPSEEK}


def github_release(record, repo, read):
    url = GITHUB + repo + "/releases?per_page=1"
    repo_url = ("https://github.com/" + repo).casefold()
    evidence = record.get("evidenceUrl", "").rstrip("/").casefold()
    if not any(link == repo_url or link.startswith(repo_url + "/")
               for link in (record["url"].rstrip("/").casefold(), evidence)):
        raise ValueError("The atlas project and the monitored GitHub repository no longer match")
    releases = json.loads(read(url))
    if not isinstance(releases, list):
        raise ValueError("Expected a GitHub release list")
    if not releases:
        return {"status": "empty", "url": url}
    item = releases[0]
    date_published = datetime.fromisoformat(item["published_at"].replace("Z", "+00:00")).date().isoformat()
    if not item.get("tag_name") or item.get("draft", True):
        raise ValueError("Invalid published release from GitHub")
    # A record without dated *version* evidence can only report an observed release.
    known = record.get("evidenceDate") if evidence == repo_url or evidence.startswith(repo_url + "/releases/") else None
    if known:
        known = date.fromisoformat(known).isoformat()
    return {"status": ("new" if date_published > known else "current") if known else "observed",
            "atlasThrough": known, "tag": item["tag_name"], "published": date_published,
            "prerelease": bool(item["prerelease"]), "url": "https://github.com/" + repo + "/releases"}


def open_prs(read):
    pulls = []
    for page in range(1, MAX_PAGES + 1):
        url = GITHUB + PROJECT + f"/pulls?state=open&sort=updated&direction=desc&per_page=100&page={page}"
        batch = json.loads(read(url))
        if not isinstance(batch, list):
            raise ValueError("Expected a GitHub pull request list")
        for row in batch:
            pulls.append({"number": int(row["number"]), "title": row["title"], "draft": bool(row["draft"]),
                          "updated": row["updated_at"], "base": row["base"]["ref"]})
        if len(batch) < 100:
            break
    return {"status": "observed", "items": pulls, "limitReached": len(pulls) == MAX_PAGES * 100,
            "url": "https://github.com/" + PROJECT + "/pulls"}


def scan(atlas, read=fetch):
    records = {r["id"]: r for r in atlas["records"]}
    outcomes = {}
    def probe(name, action):
        try:
            outcomes[name] = action()
        except (OSError, ValueError, KeyError, TypeError, AttributeError) as error:
            outcomes[name] = {"status": "error", "error": f"{type(error).__name__}: {error}"}

    probe("CAC", lambda: registry(atlas["registryCoverage"], read))
    probe("DeepSeek", lambda: deepseek(records, read))
    for rid, repo in RELEASES.items():
        probe(repo, lambda: github_release(records[rid], repo, read))
    probe("Pull requests", lambda: open_prs(read))
    return {"checkedUtc": datetime.now(timezone.utc).isoformat(timespec="seconds"), "sources": outcomes}


def summary(report):
    statuses = {"new": "有较新资料 / Newer evidence", "current": "已比对 / Compared",
                "observed": "已取得 / Observed", "empty": "无公开发版 / No published releases",
                "error": "查核失败 / Check failed"}
    lines = ["# 每日来源巡查 / Daily source scan", "", report["checkedUtc"], "",
             "比对范围 / Compared against the atlas: 国家网信办公告期、DeepSeek 公告日期。"
             " GitHub tags without dated release evidence are observations only.", ""]
    for name, row in report["sources"].items():
        lines.append(f"### {name} · {statuses[row['status']]}")
        lines.append("")
        if row["status"] == "error":
            lines.append("无法确认是否变动 / Change unknown. <code>" + escape(row["error"]) + "</code>")
        elif name == "CAC":
            lines.append(f"图志 / Atlas: {row['atlasThrough']} · 公告 / Latest: {row['latestPeriod']}")
            lines.extend("- " + month for month in row["newPeriods"])
        elif name == "DeepSeek":
            lines.append(f"图志 / Atlas: {row['atlasThrough'] or '未记录 / undated'} · 公告 / Latest: {row['latestDate']}")
            lines.extend(f"- {item['date']} · <code>{escape(item['title'])}</code>" for item in row["newReleases"])
        elif name == "Pull requests":
            lines.append(f"待审 / Open: {len(row['items'])}" + ("+ (清单上限 / limit reached)" if row["limitReached"] else ""))
            for pr in row["items"][:15]:
                number = pr["number"]
                state = "草稿 / draft" if pr["draft"] else "待审 / open"
                lines.append(f"- [#{number}](https://github.com/{PROJECT}/pull/{number}) ({state}) · <code>{escape(pr['title'])}</code>")
            if len(row["items"]) > 15:
                lines.append("详见 JSON / See JSON for the remaining entries.")
        elif "tag" in row:
            pre = " · 预发布 / prerelease" if row["prerelease"] else ""
            lines.append(f"<code>{escape(row['tag'])}</code> · {row['published']}{pre}")
        if "url" in row:
            lines.append(f"[查看来源 / Source]({row['url']})")
        lines.append("")
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("report", type=Path)
    parser.add_argument("summary", type=Path)
    args = parser.parse_args()
    report = scan(json.loads((ROOT / "data/atlas.json").read_text(encoding="utf-8-sig")))
    args.report.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    with args.summary.open("a", encoding="utf-8") as handle:
        handle.write(summary(report) + "\n")
    return int(any(s["status"] == "error" for s in report["sources"].values()))


if __name__ == "__main__":
    raise SystemExit(main())
