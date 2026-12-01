# Poikilomorph — About

Simple static profile page for your existing website. Public content and accessibility labels are in Spanish (`lang="es"`). Code identifiers, comments, and these editing instructions remain in English. Open `index.html` in a browser to preview it. No build or installation is needed.

## Change your photograph

1. Put your photograph in `images/`, for example `my-photo.jpg`.
2. Open `index.html` and find `PROFILE PHOTOGRAPH`.
3. Change `src="images/profile-placeholder.svg"` to `src="images/my-photo.jpg"`.
4. Change the image's `alt` text to `Retrato de Ricardo E. Castro-Torres`.

A square image works well. Any aspect ratio will be cropped into a circle. To adjust the crop, edit `object-position: center` in the `.portrait` rule in `styles.css` (for example, `center 30%`).

## Add academic profiles

Your Google Scholar, ORCID, Web of Science, ResearchGate, and SNII profile links are included, with SNII last. Find `ACADEMIC PROFILE LINKS` in `index.html` to change their `href` values if needed.

The professional name, explanation of the website's name, website purpose, and short biography also have labelled HTML comments for easy editing.

## Edit the site index

Find `START SITE INDEX` in `index.html`. The complete navigation is between this marker and `END SITE INDEX`. The comments include a link example and explain how to add pages, topics, and subdomains.

- **Add a page:** copy an entire `<li>...</li>` line into the appropriate topic's `<ul>`. Change its `href` address and visible title.
- **Add a topic:** copy a topic's `<h3>` and following `<ul>` block inside Animal Physiology.
- **Add a subdomain:** find `SUBJECT WEBSITES` and copy an entire `<div class="index-group resources">...</div>` block. Its subject link goes inside an `<h2 class="index-label">`.

The index is a site map, with no links to sections of this profile page. Animal Physiology, Insect Physiology, and Insect Morphology share the same heading level, font, and link decoration. The two insect sites have an `(en construcción)` prefix. Animal Physiology contains the four resources, grouped by topic. The links are ordinary HTML and do not need JavaScript to work.

On small screens the index appears above the content as a collapsible menu. Without JavaScript, it remains expanded and usable. On desktop it stays beside the article while scrolling. The colours, serif headings, and rounded panels follow the insect observation consent page.

## Accent colours

The gold accents are controlled by `--gold`, `--gold-pale`, and `--gold-dark` near the top of `styles.css`. They appear around the photograph, beside headings, in the index header, and on navigation hover states. The header's supporting text is light blue, following the consent page.

The academic profile links use light grey panels with small blue icons. The icons are inline SVGs beside the link labels in `index.html`; no external images or icon libraries are needed. The large name and the smaller light-blue italic subtitle below it follow the consent page's two-level header typography.

Each section in the left column has its own white rounded panel. Find `SECTION PANELS` in `styles.css` to adjust the panel padding; the `gap: 1rem` on `.profile-card` controls the space between them. The site index stays in one continuous panel.

## Publish on your existing domain

Upload `index.html`, `styles.css`, and the `images/` folder together to an `about/` folder on your website. The page can then be linked from your homepage at `/about/`. This folder has not been deployed.
