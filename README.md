# patchworkmods.com

The website for [patchwork](https://github.com/patchwork-mods/patchwork).
Plain HTML and CSS, no build step, served by GitHub Pages.

Preview it locally with any static server, e.g. `python3 -m http.server`.

## Hosting

- GitHub Pages: deploy from branch `main`, folder `/` (root).
- `CNAME` holds the custom domain; `.nojekyll` stops Pages running Jekyll.
- DNS for `patchworkmods.com`: `A` records to `185.199.108.153`,
  `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (and the
  matching `AAAA` records, optionally), plus `CNAME www` → `patchwork-mods.github.io`.

Screenshots in `img/shots/` are WebP copies of the main repo's
`docs/images/screenshots/`.
