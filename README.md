# Beyond The Wild

A one-page portfolio for **Beyond The Wild**: travel, animals and nature, personal and professional growth, and the life being built in Portugal. Dark, cinematic, and edited from a single config file.

The site keeps the [travel portfolio template](https://github.com/TruziqScripting/portfolio-template-travel) build. There is no framework. `config.js` is baked into real HTML so search engines, link previews and phones get the page without running JavaScript. GitHub Pages hosts it. A push to `main` that changes the config, the design or a photo runs the Build site action and republishes.

![Desktop preview](docs/screenshot-desktop.jpg)

<img src="docs/screenshot-mobile.jpg" alt="Mobile preview" width="260">

## Edit the site

Open [`config.js`](config.js). That file holds the words, the section order, the photos and the links.

| What you want to change | Where |
|---|---|
| Section order or menu labels | `sections`. Move a line to reorder. Delete a line to hide a section. The menu follows the list. |
| About copy | `about`. The wording is fixed for now; the four cards are the `pillars` list. |
| Pillars and gallery filters | `pillars`. The same four drive the About cards and the Work filters. |
| Photos and films | `portfolio.items`, `hero.image`, `portugal.image`, `stories`. |
| Instagram, TikTok, collaborations email | `socials`. |
| Footer line | `closing`. The About section ends on the same line. |
| Creator name | `creatorName`. Leave it empty until the name is confirmed. |

A brand-new kind of section (not just a reorder or a rename) also needs a renderer in [`build.js`](build.js). Renaming a hash or a menu label does not.

Adventure frames belong under **Travel & Exploration** (`pillar: "travel"`).

## Before launch

Search the repo for `PLACEHOLDER` and replace:

- `creatorName` in `config.js`. It is intentionally empty. The page does not show a personal name until this is set. Then it is used in the title, the footer and the structured data.
- The collaborations email (`socials`, the entry with `network: "email"`). Set `placeholder` to `false` once the address is real.
- The TikTok URL. Set `placeholder` to `false` once the account exists, or remove that entry.
- Every image under `assets/placeholders/` and every film URL. Drop a new file in `assets/` (or replace the file in place) and point `image` / `src` at it.
- `seo.url`, `sitemap.xml` and `robots.txt` if you move off GitHub Pages onto a custom domain. Leave `seo.url` empty on GitHub Pages; the build detects it.

Placeholder frames are also called out in the footer, on the TikTok link, and under the email address.

## Add a photo or a film

1. Copy an object in `portfolio.items`.
2. Set `pillar` to `travel`, `nature`, `growth` or `lifestyle`.
3. Set `type` to `photo` or `video`.
4. Point `image` at the still. For a film, `src` is the mp4 and `image` is the poster.

`wide: true` makes a tile span two columns on a large screen.

Featured stories are `stories.items`. Set `hrefKey` to a section key (`"portugal"`, `"portfolio"`, …) when the card should open that part of the page. `stories.upcoming` is the “still to come” list.

The hero still is `hero.image`. The build turns it into AVIF, WebP and JPEG sizes, plus the share image used for link previews. `hero.video` is optional and only attempted on a wide screen, with motion allowed and data-saver off. Phones keep the still.

## Build

You do not need a local install to publish. Commit `config.js` or a file in `assets/` to `main`. The action [`.github/workflows/build.yml`](.github/workflows/build.yml) runs `npm run build` and commits the result.

On your computer:

```bash
npm install          # once: sharp (images), csso + terser (minify)
npm run build        # images → minify → index.html, sitemap.xml, robots.txt
npm run serve        # preview at http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run build` | Optimise images, minify CSS and JS, write `index.html`. |
| `npm run images` | Favicon from `photo`, hero sizes and the share image from `hero.image`. |
| `npm run minify` | Regenerate `styles.min.css` and `script.min.js`. Do this after any design change. |
| `node build.js` | Only regenerate the HTML, sitemap and robots file. |

The page links to the minified CSS and JS. Edit `styles.css` and `script.js`, then minify. GitHub Pages needs the [`.nojekyll`](.nojekyll) file, which is already here, so files that start with `_` are published.

## GitHub Pages

**Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)`.**

The live URL for this repository is detected as `https://truziqscripting.github.io/beyond-the-wild/`. For a custom domain, add a `CNAME` file and set `seo.url` to the full address, including the trailing slash.

If the action cannot push: **Settings → Actions → General → Workflow permissions → Read and write permissions**, then re-run it.

## Fonts and credit

DM Serif Display and DM Sans are self-hosted under the [SIL Open Font License](assets/fonts/OFL.txt). No third-party font request.

This project is built on the travel portfolio template by [Omar Elhoushi](https://truziqscripting.github.io/omar-portfolio/). The template is MIT; see [LICENSE](LICENSE). Please keep this credit.
