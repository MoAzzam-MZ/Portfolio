# Portfolio

Personal portfolio website for Mohamed Azzam, a Java developer and Statistics
and Computer Science student at Alexandria University.

## Pages

- `index.html` — introduction and featured projects
- `about.html` — background and skills
- `projects.html` — all projects
- `project.html?id=<id>` — details for one project
- `contact.html` — contact form with client-side validation

Project data lives in `js/data.js`; adding a project there updates the home
page, the projects page and the detail page automatically.

## Built with

Plain HTML, CSS and JavaScript — no build step and no dependencies. The site
supports light and dark themes, keyboard navigation and reduced motion.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Note

The contact form is a front-end demo: it validates input in the browser but
does not send messages anywhere yet.
