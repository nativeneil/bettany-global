# A. Bettany Global

A parody site for twelve friends and one Christmas party. It is not a real company.

One page, five worlds. A visitor chooses how they would like to be sold to, and can change mood at any time. Every call to action in every world leads to the agent, Agentic Come-merce™.

| World | File | Idea |
|---|---|---|
| Maison Bettany | `site/worlds/d1.html` | A perfume house |
| Smoulder | `site/worlds/d2.html` | A dating app |
| Channel 969 | `site/worlds/d3.html` | Late-night telly and Teletext |
| Reduced to Clear | `site/worlds/d4.html` | The yellow-sticker shelf |
| Financial Models Upstairs | `site/worlds/d5.html` | A neon street |

## Changing the agent's jokes

Edit `public/lines.md`. It is grouped by person and explains its own format. The live site reads it on load; if it cannot be read, the built-in lines in `site/data.js` are used.

## How it is built

- `site/data.js` holds every joke, every profile, the org chart and the innuendo engine (`ABG.respond(text)`). Change a joke here and all five worlds change.
- `site/shell.html` is the page: a thin strip, the stage, and the chooser.
- Each world is a self-contained fragment mounted in a Shadow DOM. Its script returns `{ destroy, goAgent }`.
- `node build.mjs` writes `dist/`. There are no dependencies.

```
npm run build   # writes dist/
npm run dev     # builds, then serves dist/
```

## Links to a section

`/#smoulder` opens a world. `/#smoulder/team` opens a section (home, team, org, services, agent, lastyear). `/#soho/team/pete` opens a person. World names: maison, smoulder, ch969, reduced, soho.

## Cross-browser check

`tools/cross-browser.mjs` opens every section of every world at nine screen sizes in Chromium, Firefox or WebKit and prints what it finds. See the comment at the top of the file.
