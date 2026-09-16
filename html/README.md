# Foundry HTML edition

This edition is plain HTML, compiled Tailwind CSS, local assets, and a small
vanilla JavaScript file. React and Next.js are not used to build or run it.

## Preview locally

From the downloaded Foundry project:

```sh
bun install
bun run preview:html
```

Open [http://localhost:4173](http://localhost:4173). The local HTTP origin lets
the browser load the bundled fonts, mode preference, and every nested route.

Avoid opening `dist/index.html` with a `file://` URL for review. Some browsers
give local files an opaque origin and refuse local font or linked-asset loads.
The theme has no CDN dependency; the HTTP server only reads `html/dist/`.

If you do not use Bun, serve the ready output with Python:

```sh
python3 -m http.server 4173 --directory html/dist
```

## Edit and rebuild

Edit the Nunjucks templates, CSS, data, or vanilla script in `html/src/`, then
compile the ready output:

```sh
bun run build:html
```

The source map is small:

```text
html/
  html.json          routes, data file, asset copies
  src/
    layouts/base.html
    components/*.html
    pages/*.html
    data/site.json
    css/theme.css
    js/main.js
  dist/
```

`html/dist/` is the deployable folder. Upload it to any static host without a
server runtime or build command.

## Icons and fonts

UI icons are inline SVG paths from `lucide-react`, set to `currentColor` and a
1.5 stroke. They need no icon script, web component, sprite, or network call.

Fraunces, Archivo, and IBM Plex Mono are self-hosted in
`html/dist/assets/fonts/`. Their SIL Open Font License files ship beside them.
The compiled stylesheet references those local files with relative URLs.
