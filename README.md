# Yushi Wang — Academic Homepage

An English academic homepage for GitHub Pages. No build step or dependencies are needed.

## Deploy on GitHub Pages

1. Create a repository named `<your-github-username>.github.io` on GitHub. Replace the placeholder with your actual GitHub username; it does not have to be `yushi-wang`.
2. Upload **the contents of this folder**, including `index.html`, `style.css`, `script.js`, `assets/`, and `.nojekyll`, to the root of the repository's `main` branch.
3. Open **Settings → Pages → Build and deployment**. Select **Deploy from a branch**, choose **main** and **/(root)**, then save.
4. Your homepage will be available at `https://<your-github-username>.github.io/` after GitHub finishes deploying.

For a project repository, these same relative paths also work at `https://<username>.github.io/<repository>/`.

## Preview locally

Open `index.html` in your browser, or run `python3 -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Edit content

- `index.html`: biography, affiliation, challenge rankings, paper cards, and displayed email.
- `style.css`: colors, layout, typography, and responsive behavior.
- `script.js`: publication filters, current-section navigation, and email link. The visible address uses `<at>`; the mail client link is assembled when the page loads.
- `assets/`: paper figures, editable SVG research overviews, and favicon.
- `publications.json`: reference metadata for convenient reuse. The page is deliberately rendered in HTML so it works without JavaScript; editing this JSON alone does not change the displayed cards.

The first / co-first author grouping and challenge placements follow the information supplied by Yushi Wang. Author order follows the public paper records. Abstracts are short editorial summaries, not verbatim abstracts. Figures link to their full-size versions. Any conceptual overview is explicitly labeled and is not an original paper figure.

Source URLs and figure provenance are recorded in `SOURCES.md`. No photograph, CV, or unprovided social profile is assumed.
