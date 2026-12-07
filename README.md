# mjoshevski — portfolio

Personal portfolio site built with [Astro](https://astro.build).

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in ./dist
```

## Where things live

| What | File |
| --- | --- |
| Name, tagline, contact, stats, experience timeline | `src/data/profile.ts` |
| Released games (one Markdown file each) | `src/content/released_games/*.md` |
| Personal projects | `src/content/projects/*.md` |
| Field definitions for both | `src/content/config.ts` |
| Colours, fonts, shared styles | `src/styles/global.css` |
| Trailers, thumbnails, CV PDF | `public/media/`, `public/` |

To add a game, copy an existing file in `src/content/released_games/`, change the front matter
(`order` sets its position), and drop its `*_thumb.jpg` and `*_trailer.mp4` into `public/media/`.
Projects can set `draft: true` to hide them, or `page: true` to get a detail page.
