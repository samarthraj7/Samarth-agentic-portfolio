# Photos

These are already in place. Every file is 900 × 1125 (a 4:5 portrait frame,
which is the shape the site draws), JPEG quality 82, progressive.

| Filename       | Where it appears              | Source          |
| -------------- | ----------------------------- | --------------- |
| `portrait.jpg` | "Who is writing" (01)         | IMG_5509        |
| `cricket.jpg`  | "Away from the terminal" (05) | DSC04205        |
| `usc.jpg`      | "Away from the terminal" (05) | IMG_6721        |
| `travel.jpg`   | "Away from the terminal" (05) | IMG_4371        |
| `sequoia.jpg`  | "Away from the terminal" (05) | IMG_0811        |
| `bigsur.jpg`   | "Away from the terminal" (05) | IMG_2391        |

The originals (HEIC straight off the phone) are in `.photos-original/` at the
repository root, which git ignores.

## Swapping a photo

1. Put the new file here under the name above, cropped to 4:5. A missing or
   misnamed file renders a labelled placeholder frame rather than breaking the
   layout, so mistakes are obvious and harmless.
2. Captions live in `LIFE.cards` in `src/data/profile.js`.

HEIC will not display in most browsers, so convert before dropping a phone photo
in. [Squoosh](https://squoosh.app) does the conversion, crop and compression in
one pass — aim for under ~350 KB.

## Gallery layout

The gallery is a 6-column grid. A standard card spans 2 columns, and
`span: 'wide'` spans 3. So two wide cards fill a row, or three standard ones —
the current set is two wide followed by three standard, which fills both rows
exactly. Any other mix leaves a gap at the end of the last row.
