# China AI Atlas

**[Explore the interactive map](https://zhongguo-ai-tuzhi-gn26.maple-crab-5605.chatgpt.site/?lang=en)**

[简体中文](README.md) · [Changelog](CHANGELOG.md) · [Contribute](CONTRIBUTING.en.md)

Explore China's AI companies, computing facilities, research institutes, universities, models and datasets on an interactive offline map. Select a city to open its profile. Combine layers with province, city, category and keyword filters. For example, select computing infrastructure and research institutes, then choose Zhejiang and Hangzhou to see both in the same city. Each entry links to a source.

**Funding & listings** maps verified disclosures by company headquarters. The initial coverage includes 12 existing companies, 5 cities and 20 events. Select this layer on its own to combine investor, funding year, listing status, city and category filters.

## November 28, 2026 snapshot

The map contains **2,130 entries across 130 cities and regions**. The size of a city marker reflects the entries that match the current filters.

| Layer | Entries | Layer | Entries |
| --- | ---: | --- | ---: |
| AI companies | 53 | AI chips | 17 |
| Technology companies | 35 | Open source | 47 |
| Computing infrastructure | 108 | Datasets and benchmarks | 18 |
| Research institutes | 43 | Filings and registrations | 1,530 |
| Former Project 211 universities | 115 | AI higher education | 144 |
| Industry applications | 18 | | |

**Where is AI in use?** Select **Industry applications** on its own to filter by sector, deployment stage, province and city. For example, select **Transport** and **In operation** to find AI-assisted berth scheduling at Qingdao Port. The first 18 cases cover 15 cities and are mapped where the work takes place. Each profile identifies the adopting organization, the task, any supplier named by the source and the publication date supporting the reported stage. [Qingdao Port source](https://www.mot.gov.cn/zhuanti/2026shiwuwuguihua/202609/t20260904_4223789.html)

**Filings and registrations.** The map includes 787 filed services and 743 registered applications. At the November 28 review, the most recent national notice was published on November 20 and covered records through **October 31**. Nationwide cumulative totals stood at 1,245 services and 955 applications. The atlas reviewed seven national annexes covering September 2025 through October 2026. A further 315 records from these annexes still need city-level evidence. The national totals cover all filing periods. The map count covers the entries that have been included and located. [Latest national notice](https://www.cac.gov.cn/2026-11/20/c_1796918603542950.htm) · [National annex archive](https://www.cac.gov.cn/2024-04/02/c_1713729983803145.htm) · [Records awaiting a location](data/pending-locations.json)

**November local updates.** The Jiangsu notice published on November 18 adds 13 filings dated November 16 and 18. The Shanghai notice published on November 26 adds 14 registrations dated **November 25**. Other local notices can be submitted individually. Entry profiles retain the name, legal entity, identifier and date from the notice. [Jiangsu regulator](https://jswx.gov.cn/fwhd/tzgg/202611/t20261118_1373147.shtml) · [Shanghai regulator](https://mp.weixin.qq.com/s/HjbH9OLfESbLwdA-d3RACw)

## Open the map locally

Run the following command from the repository root with Python 3.8 or newer. The build uses the Python standard library.

```sh
python scripts/build.py
```

Open `index.html` in a browser, or copy `build/china-ai-atlas.html` for a portable, single-file version. Use the header to switch between Chinese and English. To open a specific language by URL, serve the repository locally.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Append `?lang=en` to open the English interface directly. [English preview](http://127.0.0.1:8000/?lang=en) · [Chinese preview](http://127.0.0.1:8000/?lang=zh)

## Sources, names and locations

- The historical Project 211 layer distinguishes the separately located mining, geoscience and petroleum universities. The AI higher education layer includes 142 undergraduate AI majors in the Ministry of Education's 2019 registration list and two schools of AI documented in 2026. Use the category filter to distinguish them. [Project 211 list](https://www.moe.gov.cn/srcsite/A22/s7065/200512/t20051223_82762.html) · [2019 degree registration list](https://www.moe.gov.cn/srcsite/A08/moe_1034/s4930/202003/W020200303365402032446.pdf) · [2026 higher education directory](https://www.moe.gov.cn/jyb_xxgk/s5743/s5744/A03/202606/t20260618_1441074.html)
- Company and institute entries identify the relevant headquarters, office or research site. Models and open-source projects are located by their founding team. A computing cluster spanning multiple cities has one representative city and an explanation of its geographic extent.
- English entries use established English names where available. Other display names may be descriptive translations or romanizations. The original Chinese name, legal entity and official identifier remain available for checking registry entries.
- The basemap uses the Albers equal-area projection from *Shanhe Tuzhi*. Provincial boundaries and city reference data come from GeoJSON.CN 1.6.3, terrain from NOAA ETOPO 2022 and rivers from Natural Earth. The West Lake image is an AI-generated illustration. Refer to the original providers for the terms that apply to geographic datasets, notices and other third-party material. [GeoJSON.CN](https://geojson.cn/data/atlas/china) · [NOAA ETOPO](https://www.ncei.noaa.gov/products/etopo-global-relief-model) · [Natural Earth](https://www.naturalearthdata.com/)

## Help keep a city up to date

Select **Suggest a correction** on an entry, describe the change and share a source. Suggestions for missing organizations, broken links, verified locations and English translations are welcome. [Report an update or browse issues](https://github.com/nickfast2025/china-ai-atlas/issues) · [Contribution guide](CONTRIBUTING.en.md)

Include a Markdown note in `changes/` with each pull request. Give the date, the change and the supporting evidence. CI checks the data and change note. Repository owner nickfast2025 makes the final merge decision after source review. The changelog indexes updates by version. [Change notes](changes/) · [Changelog](CHANGELOG.md)

The source dataset stores entries and stable integer IDs in `records`, city locations and projected coordinates in `cities`, provinces in `provinces` and Chinese character mappings for search in `simplify`. After editing the source file, run the build to generate browser data and the portable map. [Source dataset](data/atlas.json) · [Interface](app.js) · [Map code](map.js)

## Daily checks and version review

After this edition reaches `main`, GitHub Actions is scheduled to scan the national filing index, selected official update sources and open PRs at 08:35 China Standard Time each day. Its summary and JSON artifact show the outcome for each source. A separate 09:00 Codex review checks proposed data changes and community PRs. Repository owner nickfast2025 makes the final merge decision. [Daily workflow](.github/workflows/daily-sources.yml) · [Open PRs](https://github.com/nickfast2025/china-ai-atlas/pulls)
