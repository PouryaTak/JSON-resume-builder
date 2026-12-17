# Resume Builder

Paste a resume as JSON, adjust its typography, and download a selectable, single-column PDF. The editor and settings are stored in the browser’s local storage. PDF generation and text extraction run in browser workers and reuse the exact PDF bytes for preview and download.

[Open Resume Builder](https://pouryatak.github.io/JSON-resume-builder/)

## Run locally

Requires Node.js 24+ and pnpm 11.9.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the Local URL printed by Vite. Choose **Load sample** for a fictional resume with every field. Choose **Download JSON Schema** from the editor footer to use the generated JSON Schema in other editors.

## Resume JSON

```json
{
  "name": "Jane Doe",
  "contact": {
    "email": "jane@example.com",
    "phone": "(+1) 555-010-0100"
  },
  "contactOrder": ["email", "phone"]
}
```

Only `name` and `contact.email` are required. JSON must use double quotes and omit comments and trailing commas. The editor reports invalid values and unknown keys at their JSON paths. It keeps the last valid PDF visible while you edit invalid JSON.

The app restores your editor draft and PDF settings when you reopen it in the same browser and site. The latest uploaded file is also kept as a separate copy. Use **Restore** followed by its filename in the editor footer to recover the original JSON after editing it or loading the sample. Clearing the site’s browser data removes these saved copies.

| Field | Optional content |
| --- | --- |
| `headline` | Professional title or headline |
| `contact` | `phone`, `location`, `links` with `label` and `url`, and `languages` as a list of strings |
| `contactOrder` | The preferred order of `phone`, `email`, `location`, `links`, and `languages` in the header |
| `summary` | One text paragraph |
| `experience` | Jobs with `company`, `title`, `start`, `end`, `location`, `description`, and `items` |
| `skills` | Groups with `stack` and `tools` as a list of strings |
| `projects` | Projects with `name`, `url`, `description`, and `items` |
| `education` | Records with `school`, `degree`, `start`, `end`, and `items` |
| `certifications` | Records with `name`, `issuer`, and `date` |
| `sectionOrder` | The preferred order of section keys |

Experience dates use `YYYY-MM`. Set `end` to `null` to display “Present.” Education and certification dates accept `YYYY` or `YYYY-MM`. Link URLs use HTTP or HTTPS. The `items` arrays contain bullet text without a bullet prefix.

Unlisted contact fields and sections with content follow the specified `contactOrder` and `sectionOrder` in the default order shown above. Empty fields and sections are omitted. The complete example lives in [src/schema/sample.ts](src/schema/sample.ts).

## PDF settings and extraction

Choose Letter, A4, Legal, or a custom page from approximately 100 to 500 mm per side. The default is Letter with Carlito at a 1× size scale. The global font and scale supply the defaults for every text role. A role can override its family, point size, and color. The settings file contains overrides and can be imported into another browser.

The extraction check compares normalized PDF.js output with the expected reading order. Its details display missing or reordered strings and the extracted text. Warnings cover page count, small text, a missing phone number, unavailable glyphs, long bullets, and bullets without a measurable result. A job lead and each bullet need to fit on a page. For an oversized block, use a taller page, smaller type or margins, or shorter text.

## Add a font

1. Place licensed static TTF or WOFF files under `public/fonts/<family>/` as `regular`, `bold`, `italic`, and `bold-italic` with the matching extension. Add a copy of the license.
2. Add the display name, folder, and extension to `fontAssets` in [src/pdf/theme.ts](src/pdf/theme.ts). The settings selector and extraction tests use that list.
3. Run `pnpm test` to check text extraction for the new family on Letter and A4.

Carlito and Lato use original Google Fonts TTF files. Source Sans 3 uses Adobe’s static TTF release. Inter, Source Serif 4, and EB Garamond are static WOFF instances from the Google Fonts source families. The renderer downloads faces from the local origin as needed and caches them in its worker.

## Build and deploy

```sh
pnpm build
pnpm preview
```

Serve the contents of `dist/` on a static host. For Cloudflare Pages, Netlify, and Vercel, use `pnpm build` as the build command and `dist` as the output directory. [Vite static deployment guide](https://vite.dev/guide/static-deploy)

The [CI workflow](.github/workflows/ci.yml) publishes the verified build to GitHub Pages from `main`. See [Release](docs/release.md) for deployment and rollback.

When building manually for a subdirectory, use the path that serves the app.

```sh
VITE_BASE_PATH=/JSON-resume-builder/ pnpm build
```

For a root domain, use the default base path `/`. [Vite GitHub Pages guide](https://vite.dev/guide/static-deploy#github-pages)

The built HTML enforces a same-origin Content Security Policy. The included `_headers` file enables the corresponding HTTP policy on hosts that support it, including Cloudflare Pages and Netlify. The PDF layout engine needs the `wasm-unsafe-eval` script directive and the editor uses inline styles. [Cloudflare Pages custom headers](https://developers.cloudflare.com/pages/configuration/headers/)

## Verify

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

Set `PLAYWRIGHT_CHANNEL=chrome` to use an installed Google Chrome. The browser test exercises JSON upload, typography overrides, the downloaded PDF’s bytes and text, the last-valid preview, and keyboard navigation on mobile. To test a different static server, set `PLAYWRIGHT_BASE_URL` to its app URL.
