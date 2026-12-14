# Portfolio

Personal portfolio website for Mohamed Azzam, a Java developer and Statistics
and Computer Science student at Alexandria University.

## Pages

- `index.html` — introduction and featured projects
- `about.html` — background and skills
- `projects.html` — all projects
- `project.html?id=<id>` — details for one project
- `contact.html` — contact form that sends messages through Formspree

Project data lives in `js/data.js`; adding a project there updates the home
page, the projects page and the detail page automatically.

## Design

Dark-first design with gradient accents, project cards, a sticky blurred
header and subtle motion that respects `prefers-reduced-motion`. A light theme
is available from the toggle in the header, and the visitor's choice is
remembered. The layout is responsive down to small phones.

## Built with

Plain HTML, CSS and JavaScript — no build step and no dependencies. The site
supports keyboard navigation, ARIA-labelled form validation and reduced
motion.

## Contact form setup (Formspree)

The contact form sends through [Formspree](https://formspree.io), which
forwards each message to the owner's email. One-time setup:

1. Create a free account at <https://formspree.io> and add a new form,
   choosing the email address that should receive messages.
2. Copy the form's endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. In `js/contact.js`, replace `YOUR_FORM_ID` in the `FORMSPREE_ENDPOINT`
   constant at the top of the file with your form ID.
4. Send yourself a test message from `contact.html`. Formspree emails a
   one-time confirmation link for the first submission; click it to activate
   the form.

Until the form ID is set, the page tells visitors the form is not configured
yet instead of pretending to send.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.
