# kevinlwebb.github.io

Personal hub and live project directory for **Kevin Webb** — live at [kevinlwebb.github.io](https://kevinlwebb.github.io/).

Built with vanilla HTML, CSS, and JavaScript (no framework, build step, or database).

## What's Inside

- **Single-view personal hub**: Profile, live San Diego time, and direct links to all social channels and live GitHub Pages apps in one clean desktop viewport (and stacked mobile layout).
- **Interactive preview stage**: Hover any link to preview bespoke visual artwork for that destination, or click the soccer pitch canvas at rest to kick the ball.
- **Data-driven configuration**: All bio details, social links, and live project entries live in [`js/config.js`](js/config.js), so adding or removing links never requires editing HTML.

## Featured GitHub Pages

- [SDFC Analytics](https://kevinlwebb.github.io/sdfc-analytics/) — San Diego FC matchday story, expected goals, travel & turf splits, and player value
- [Fixtura](https://kevinlwebb.github.io/fixtura/) — Ad-free daily global soccer fixture calendar with local kickoff times and TV channels
- [DFW Environmental Dashboard](https://kevinlwebb.github.io/Dallas-Environmental-Dashboard/) — Live North Texas AQI & weather telemetry, interactive map, and 12-month forecast
- [Georgia School Analysis](https://kevinlwebb.github.io/School-Discrimination-Analysis/) — 2015–2021 CRDC civil-rights investigation, interactive map, and GLM/ML findings
- [Tweet Aggression NLP](https://kevinlwebb.github.io/TwitterAggressionProject/) — Client-side tweet aggression classifier, leakage forensics, and 5-fold CV benchmark

## Project Structure

```text
kevinlwebb.github.io/
├── index.html          # Page layout and semantic markup
├── assets/
│   └── favicon.svg     # Site icon
├── css/
│   └── style.css       # Daylight studio theme, typography & responsive rules
├── js/
│   ├── config.js       # Edit profile info, social links, and live projects here
│   └── main.js         # Interactive pitch canvas, hover previews, and filtering
└── README.md
```

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/`.
