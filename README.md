# Portfolio

My portfolio: a railway coach that floats through one day of sky, from my school in Aligarh to my job in Noida, with my projects on the way.

React, Vite and GSAP. It is a static site, so it needs no server or database. Contact goes through email.

## Run it

```
npm install
npm run dev
```

`npm run build` writes the finished site to `dist/`.

## Where things are

| Path                       | What it holds                                                     |
| -------------------------- | ----------------------------------------------------------------- |
| `src/content.js`           | Every word and link on the site. Change text here                 |
| `src/sections/`            | One file for each part of the page                                |
| `src/lib/useFrames.js`     | Loads a row of pictures (coach, computer) and draws the right one |
| `src/index.css`            | All styles, with the colours at the top                           |
| `public/art/`              | The coach, computer, trunk, clouds and kites, all made for this site          |
| `public/share.jpg`         | The picture people see when the link is shared                    |
| `public/shots/`            | Screenshots of the projects                                       |
| `public/*.pdf`             | The resume behind the download button                             |

The colours, type and motion are described in [DESIGN.md](DESIGN.md).
