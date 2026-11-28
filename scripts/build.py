"""Build the browser data bundle and a portable copy of the China AI Atlas."""

import base64
import json
from pathlib import Path
from tempfile import NamedTemporaryFile


ROOT = Path(__file__).resolve().parents[1]


def write_atomic(path, text):
    path.parent.mkdir(parents=True, exist_ok=True)
    with NamedTemporaryFile("w", encoding="utf-8", newline="\n", dir=path.parent,
                           delete=False) as handle:
        temp = Path(handle.name)
        try:
            handle.write(text)
        except BaseException:
            handle.close()
            temp.unlink(missing_ok=True)
            raise
    try:
        temp.replace(path)
    finally:
        temp.unlink(missing_ok=True)


def main():
    data = json.loads((ROOT / "data/atlas.json").read_text(encoding="utf-8"))
    ids = set()
    for row in data["records"]:
        if not isinstance(row["id"], int) or row["id"] in ids:
            raise ValueError(f"Missing or repeated numeric record ID: {row.get('id')}")
        ids.add(row["id"])
        if data["cities"].get(row["city"], {}).get("province") != row["province"]:
            raise ValueError(f"City or province mismatch for record {row['id']}")
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    data_js = "window.ATLAS=" + payload + ";\n"

    html = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "style.css").read_text(encoding="utf-8")
    media = {}
    for name in ("terrain", "hangzhou", "inset"):
        raw = (ROOT / f"{name}.webp").read_bytes()
        media[name] = "data:image/webp;base64," + base64.b64encode(raw).decode("ascii")
    html = html.replace('<link rel="stylesheet" href="style.css">', "<style>" + css + "</style>")
    html = html.replace('src="inset.webp"', 'src="' + media.pop("inset") + '"')
    for name in ("data", "locale", "app", "map"):
        if name == "data":
            code = "window.ATLAS_ASSETS=" + json.dumps(media, separators=(",", ":")) + ";\n" + data_js
        else:
            code = (ROOT / f"{name}.js").read_text(encoding="utf-8")
        html = html.replace(f'<script src="{name}.js"></script>', "<script>" + code + "</script>")
    write_atomic(ROOT / "data.js", data_js)
    write_atomic(ROOT / "build/china-ai-atlas.html", html)
    print(f"Built {len(ids)} records for {len(data['cities'])} cities and regions.")


if __name__ == "__main__":
    main()
