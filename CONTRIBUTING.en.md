# Contribute a local update

[简体中文](CONTRIBUTING.md)

If you know one city, university or open-source project, you can help keep its entry current. Reports and pull requests in English, Traditional Chinese or Simplified Chinese are welcome.

## Report a change

Open an entry in the atlas and select **Suggest a correction** (回报这笔资料). The form includes its name, city and ID. Describe the change in one sentence and link to an official announcement or the project website. To suggest a missing entry, [open a data report](https://github.com/nickfast2025/china-ai-atlas/issues/new?template=atlas-update.yml). A broken link can also be reported using the old URL.

## Send a pull request

1. Open [data/atlas.json](data/atlas.json) and search for the entry. For example, search for “DeepSeek” to find the Hangzhou record with ID `0`.
2. Select the pencil icon to edit the file. Keep the existing ID. When a source changes, update both `sourceTitle` and `url`. Keep the Chinese and English names and summaries in sync (`name`, `nameEn`, `summary`, `summaryEn`). Add an English label to `subtypesEn` for a new category.
3. In the same branch, add a Markdown file such as `changes/2026-11-28-hangzhou-institute.md`. In one or two sentences, give the date, the change and its source. For a code or documentation change, describe its effect on readers.
4. Open a pull request with the city, organization and change in the title. Link the supporting source and any related issue. Automated checks validate the atlas data and change note. The review process checks the evidence. Repository owner nickfast2025 makes the final merge decision.

To preview locally, run `python scripts/build.py` and open `index.html`. Only the project sources need to be committed.

## Add an industry application

For an industry application, name the organization using AI, the task and the city where it takes place. Link to a dated account from the adopter, supplier or public authority that supports the reported stage. Use `pilot` for a limited trial and `operational` for documented use in the organization's work. Supply the adopter in both languages. Both supplier fields may be `null` when the source does not establish a supplier. If a pilot enters regular use, update the existing entry and link both sources in the change note.

## Check an official notice

As of November 28, 2026, the latest reviewed national notice was published on November 20 and covers filings through October 31. The atlas also incorporates individual November notices from local regulators. [National notice](https://www.cac.gov.cn/2026-11/20/c_1796918603542950.htm)

To take on one notice, open an issue with its URL, reporting period and the province you plan to check. Match records by their official filing or registration identifiers. Preserve the original date for retrospective registrations. For a change of name or operator, keep the original ID and filing date and record the amendment date separately. A provincial jurisdiction may cover multiple cities. If the city still needs confirmation, leave the filing number and your findings in the issue.
