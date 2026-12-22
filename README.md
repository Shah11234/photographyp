# by Brynn Rileigh

Portfolio and inquiry site for Brynn Rileigh, a Virginia and travel photographer. Built with Next.js and TypeScript.

Pages: Home, Portfolio, Elopements, About, Inquire.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Put it online (GitHub Pages)

The live site is the `gh-pages` branch. To update it after a change:

```bash
npm run build:pages
touch out/.nojekyll
npx gh-pages -d out --dotfiles
```

In the repo's Settings > Pages, the source must be "Deploy from a branch", `gh-pages`, `/ (root)`.

Note: GitHub's free plan only allows Pages on public repositories.

## Add photos

Drop files into these folders. No code changes are needed.

| Folder | What goes there |
| --- | --- |
| `public/photos/site/` | `hero.jpg` (portrait), `elopement.jpg`, `portrait.jpg` (Brynn) |
| `public/photos/couples/` and the other session folders | Any number of photos for that portfolio section |

- Photos show in file name order, so start names with numbers: `01-walking-by-the-river.jpg`.
- The rest of the name becomes the description that screen readers use.
- The first photo in each folder is the cover on the home page.
- Export at about 2400px on the long edge. The site makes smaller versions itself.
- Until a photo is added, a drawn landscape fills its place.

This repository is public, so anything added here can be seen by anyone. Check that Brynn and her clients are happy with each photo first.

## Change the words

All reviews, the about story and session descriptions are in `content/site.ts`. Text in `[square brackets]` still needs Brynn's real words. Headings are in the page files under `app/`.

## Connect the inquiry form

1. Create a form at a service such as Formspree, using Brynn's email.
2. Copy `.env.example` to `.env.local` and paste in the form address.
3. Rebuild and publish again (see "Put it online").

Until then, the form tells visitors to message Brynn on Instagram.

## Before launch

- [ ] Add photos
- [ ] Replace every `[bracketed]` blank in `content/site.ts`
- [ ] Have Brynn approve the wording
- [ ] Connect the inquiry form and send a test
- [ ] Set `live: true` in `content/site.ts` so search engines can list the site
