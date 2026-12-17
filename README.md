# The Grand Football Score Prediction

Predicted scores for Premier League, Championship, League One and League Two fixtures over the 2026/27 festive period, served at score.stevecunningham.org.

- `pl.js`: Premier League snapshot (table, three xG trackers, injuries, fixtures)
- `efl.js`: Championship, League One and League Two snapshot (table, statz.ai xG, form, fixtures)
- `model.js`: Dixon-Coles adjusted Poisson model
- `divisions.js`: puts each division into one shape for the model
- `index.html`: the predictions page
- `fun.html`: "Just For Fun!" score guessing game (name and guesses kept in the browser only)
- `style.css`: shared styles
- `results.js`: final scores for the Just For Fun leaderboard (add as matches finish)
- `functions/api/`: leaderboard API (Pages Functions) using the D1 database `score-fun` (binding `DB`, see `wrangler.toml`, schema in `migrations/`)

Pushing to `main` deploys to the Cloudflare Pages project `grand-football-score` when the repository has a `CLOUDFLARE_API_TOKEN` secret.
Pushing to a `claude/...` branch deploys a preview at `<branch-with-dashes>.grand-football-score.pages.dev`.
