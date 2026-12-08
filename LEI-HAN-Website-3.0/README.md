# LEI HAN — Website 3.0

A standalone static personal website for research, art, design and personal experiences. No Ruby, Jekyll, Node.js installation, or external JavaScript packages are required.

## Preview

Open `index.html` directly in a browser, or run `python3 -m http.server 8000` from this directory and visit `http://localhost:8000`.

## Pages

- `index.html` — home, profile, news and directory links.
- `research.html` — project descriptions and figures.
- `publications.html` — all eight recovered publications, newest year first.
- `art.html` — selected creative works from the original site.
- `about.html` — biography, education, teaching, awards and academic service.
- `cv.html` — online curriculum vitae and print/download controls. `assets/Lei-Han-CV.pdf` is a two-page draft based on the migrated records. Review the dates, degree labels and publication list before publishing; update the PDF separately when editing the CV.
- `journal.html` — personal entries; each article is in `journal/`. Journal content is not displayed on the home page.
- `index_layout2.html` and `showcase.html` — legacy redirect pages.

## Edit

This is plain HTML: change text directly in the corresponding page. News is now maintained in `index.html`; keep the newest dated entry first. CSS is in `assets/css/site.css` and navigation / CV print control is in `assets/js/site.js`. Figures are in `assets/images/`, named after projects. Citation files are in `assets/bib/`.

`content/site-data.json` is a human-readable snapshot of migrated content, **not a live content source**. Edit the actual HTML pages to publish changes; keep the snapshot synchronized if desired. To add an article, copy one file in `journal/`, update its title, date, body and links, then add an entry to `journal.html` in reverse chronological order. To add a publication, add its entry to `publications.html` and its full project description to `research.html`.

## GitHub Pages deployment

1. Back up your existing repository (or create a separate test branch/repository).
2. Extract the ZIP. Replace the old website files with the contents of this folder, including hidden `.github/` and `.nojekyll`. In particular, delete the old `.github/workflows/jekyll.yml`, `Gemfile`, `_config.yml`, `_layouts`, `_includes`, `_data`, `_news`, and `_publications` after backup. Do not leave the old Jekyll workflow active.
3. Commit to `main`. In Settings → Pages → Build and deployment, choose **GitHub Actions** as the source.
4. Open Actions → Deploy static website to monitor the run. The new workflow copies static files and does not install Ruby.

Alternatively, if using Pages deployment from a branch, select `main` and `/ (root)` and remove the included workflow to avoid duplicate deployment. The `.nojekyll` file disables Jekyll for the branch-based site.

## Migration notes

- All seven publication records were retained. A missing DIS 2026 entry, *Dream the Dream*, was reconstructed from the original matching BibTeX and cover. Its precise date was absent, so it is shown with the year only, after the dated 2026 records.
- Original publication dates and author spellings are retained; news dates are inherited from the original entries and should not be treated as independently verified event dates. The three Journal entries were drafted only from these news records. Review before publication.
- The original education dates, degree labels, affiliations and awards are preserved. No CV PDF was included in the original archive. The included PDF is newly generated from the migrated records and should be reviewed for completeness.
- Template demo authors, placeholders, unused badges, sample cat/pineapple images, duplicate cover, sample assets, old Ruby workflow and template README were omitted. Existing publication-related resources and the actual profile photo were kept. The original license is retained for provenance.
- The original ISEA news entry describes a poster acceptance, and no paper record or artwork asset for that project was present; no new publication claim was invented.

## Local maintenance

HTML, CSS, and JavaScript were checked in local Chromium at desktop and mobile sizes using embedded assets because direct local navigation is blocked in the test environment. The internal file and anchor audit passed; the CV PDF was rendered and inspected. GitHub Actions execution and live GitHub Pages deployment require committing to your repository and have not been performed here.
