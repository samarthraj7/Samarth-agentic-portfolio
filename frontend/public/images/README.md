# Photos

Drop your images here using these exact filenames. Until a file exists, the site
shows a labelled placeholder frame in its place — the layout never breaks.

| Filename       | Where it appears        | Shape           | Suggested size |
| -------------- | ----------------------- | --------------- | -------------- |
| `portrait.jpg` | "Who is writing" (01)   | Portrait, 4:5   | 800 × 1000     |
| `cricket.jpg`  | "Away from the terminal" (05), wide | Landscape, 4:3 | 1200 × 900 |
| `travel.jpg`   | "Away from the terminal" (05) | Landscape, 4:3 | 1000 × 750 |
| `gym.jpg`      | "Away from the terminal" (05) | Landscape, 4:3 | 1000 × 750 |
| `farm.jpg`     | "Away from the terminal" (05) | Landscape, 4:3 | 1000 × 750 |
| `build.jpg`    | "Away from the terminal" (05), wide | Landscape, 4:3 | 1200 × 900 |

Notes:

- `.jpg` is assumed. To use `.png` or `.webp`, change the `src` values in
  `src/data/profile.js` (`LIFE.cards`) and `src/sections/About.jsx`.
- Images are cropped with `object-fit: cover`, so keep the subject near centre.
- Keep each file under ~400 KB. [Squoosh](https://squoosh.app) is a quick way to
  compress without a build step.
- To add, remove, or re-caption a gallery photo, edit `LIFE.cards` in
  `src/data/profile.js`. Setting `span: 'wide'` makes a card span 3 grid columns
  instead of 2.
