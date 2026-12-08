# Website maintenance

Home is a curated introduction with utilITise first. About retains career history and every brand logo; Ideas holds articles and podcasts; Speaking holds appearances; Community holds service and leadership.

## Substack

The Refresh Substack articles GitHub Actions workflow checks https://selfhealingit.substack.com/feed once a week on Friday at 21:00 UTC (3 p.m. Central Standard Time / 4 p.m. Central Daylight Time). GitHub may delay scheduled runs. It can also be run manually from Actions. Code pushes do not trigger an additional feed refresh.

The script updates the marked article regions in index.html and ideas.html, plus substack.json. It validates and escapes feed content and keeps the last successful snapshot when the feed fails. Keep the SUBSTACK:START and SUBSTACK:END comments intact. New articles are linked to Substack rather than republished in full.

After a changed feed, the workflow commits the update and explicitly requests a GitHub Pages build. This is necessary because workflow-token commits do not trigger Pages automatically.

Local refresh: `python3 scripts/sync_substack.py`. Offline fixture: add `--feed-file /path/to/feed.xml`.

## Layout

refresh.css overrides the original styles.css. refresh.js preserves old homepage anchor links by forwarding them to the relevant new page. app.js retains the menu and podcast carousel.

All original assets are retained. Appearance images and dates remain paired in speaking.html. Historical logos are grouped by relationship rather than described as current customers.
