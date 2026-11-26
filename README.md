# portfolio

Personal portfolio site. Static HTML/CSS plus one small JS file; no build step, no external resources.

- `index.html`: single page (About, Skills, Projects, Papers, Experience, Contact).
- `projects/<name>.html`: one breakdown page per project.
- `css/style.css`, `js/main.js`, `img/`.

Preview locally: `python3 -m http.server 8000 --bind 127.0.0.1`, then open http://127.0.0.1:8000.

Placeholders to fill in are marked `class="todo"` (shown in amber): `grep -n todo index.html`.
