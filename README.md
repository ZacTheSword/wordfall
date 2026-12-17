# Wordfall Versus

Tetris meets Wordle, complete words with falling letters and stack points against other players

Have Fun :)

https://wordfall-versus.netlify.app/#

## Working on the code

The game ships as one file, `wordfall.html`, so it can run as a claude.ai artifact. That file is now **built**
from the source in `src/`; edit `src/`, never `wordfall.html` directly.

```
src/
  index.html      the page shell, with three include lines
  styles/         the stylesheet, one file per section, joined in name order
  words.txt       the word list
  game/           the game script, one file per section, joined in name order inside one closure
    042-pixel-art/  the Shop traders' pixel art, one file per trader
tools/
  build.mjs       joins src/ into wordfall.html (and deploy/site/ for Netlify)
  split.mjs       the one-off tool that cut the old wordfall.html into src/
```

```
npm install          # once: the test runner's browser library
npm run dev          # build, serve at http://127.0.0.1:8765/ and rebuild when src/ changes
npm run build        # src/ -> wordfall.html
npm run check        # fail if wordfall.html isn't what src/ builds
npm run build:site   # also write deploy/site/ for Netlify, with the Supabase settings from deploy/config.json
npm run live         # check the live website is serving deploy/site, after dragging it onto Netlify
npm test             # check, build the site, then play it headless (needs: npx playwright install chromium)
```

All the game files share one scope, as they did in the single file, so a function in one can call a function
in any other. The numbers in the names set the order; to add a section, give it a number between its
neighbours (for example `014a-...` sorts after `014-...`).

GitHub Actions runs `npm run check` and `npm test` on every push and pull request.
