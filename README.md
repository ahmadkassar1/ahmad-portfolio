# Ahmad Kassar, portfolio

The personal site of a full stack engineer: https://ahmad-portfolio-nine-weld.vercel.app

## The idea

One accounting posting in the ERP I work on used to make 204 database queries. It now makes 72. The page is built from that number.

204 square tiles spell the name on the first screen. They become the frame round each project, then the 204 queries, and 132 of them fall away. The 72 that stay spell EMAIL, which is the contact link. Every shape uses exactly that many tiles, and a test checks the counts.

## How it works

- `src/lib/tiles.ts` defines each shape as a list of cells on a grid.
- `src/components/home/tile-field.tsx` draws the tiles on one 2D canvas. It reads the position of the elements marked `data-tiles`, so the layout stays in CSS and works at any size.
- Without JavaScript, or with reduced motion, every shape is a still SVG and the page is complete.
- A section is held in place while it animates only if it fits in the window.
- No animation library, no WebGL and no third-party requests.

Content lives in `src/data`. Project screens are real captures in `public/work`, one wide and one tall version of each. The CV is `public/Ahmad_Kassar_Full_Stack_CV.pdf`.

Five small browser tools live under `/lab`: Helm, Forge, Fixtura, Redacto and Margin Lab.

## Run it

```bash
npm install
npm run dev
```

## Check it

```bash
npm run lint
npm run build && npm start
npx playwright test
```

The browser tests cover eight window sizes from 320 to 1920 pixels, reduced motion, no JavaScript, the language switch and the lab tools.
