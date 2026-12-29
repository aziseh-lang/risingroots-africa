# RisingRoots Africa website

Plain HTML, CSS and JavaScript. No build step. Open `index.html` in a browser to preview.

## Folder structure

```
site/                      <- this folder is the website. Publish only this folder.
  index.html               Home
  about.html               About
  programs.html            Programs (Rise Sessions, RootCircle, gatherings)
  events.html              Events (reads the events list)
  impact.html              Impact and stories (reads the events list)
  team.html                Team
  partner.html             Partner with us
  join.html                Join and contact form
  404.html                 Page not found (GitHub Pages uses it automatically)
  sitemap.xml, robots.txt  Search engine files
  scripts/set-site-url.sh  Changes the web address in canonical links and the sitemap
  apps-script/             Google Apps Script that lists the forms in a Drive folder
  assets/
    css/styles.css         All styles. Brand colours are at the top.
    js/main.js             Menu, footer year, events display
    js/events-data.js      THE EVENTS LIST. Edit this file to update events.
    js/forms-config.js     Address of the Google Forms feed (see below)
    img/                   Optimised photos (800px and 1400px versions)
    img/brand/             Logos, favicon, social share card (1200 x 630)
  .nojekyll                Tells GitHub Pages to serve files as they are
```

The original photos, videos and PDFs stay in the parent folder and are not published.

## Editing

- **Placeholders:** search all files for `PLACEHOLDER`. On the page they show as yellow labels, and placeholder links have a dashed outline. Replace or delete each one before launch.
- **Events:** open `assets/js/events-data.js`. The instructions are at the top of the file. Dates use the format `YYYY-MM-DD`. Past events move to "Recent" automatically.
- **Community links:** in `index.html`, find `data-placeholder` and replace `href="#"` with your real WhatsApp, Facebook, TikTok and YouTube links. Then delete `data-placeholder`.
- **Writing style:** do not use the long dash character in site copy.
- **Contact form (`join.html`):** until you set an endpoint, the form opens the visitor's email app with the message filled in. To receive messages without that step, create a free form at Formspree, copy its address and set it as `data-endpoint="..."` on the `<form data-contact-form>` in `join.html`. Send one real test message afterwards.
- **Web address:** canonical links, share tags, `sitemap.xml` and `robots.txt` use `https://aziseh-lang.github.io/risingroots-africa/`. If the site is published somewhere else, run `bash scripts/set-site-url.sh https://your-address/`.
- **Search engines:** after the site is live, submit `sitemap.xml` in Google Search Console.

## Forms from a Google Drive folder
Any Google Form you put in one Drive folder shows on the site automatically: in an "Applications open" band on the home page, in the RootCircle section of Programs, and on the Join page. A form disappears when you turn off "Accepting responses". A form whose title starts with an underscore (for example `_Draft cohort 2`) is never shown. New forms appear within about 5 minutes.

One-time setup, about 10 minutes, using the Google account that owns the forms:
1. Create a Drive folder, for example "RisingRoots website forms", and put the forms in it. Open the folder and copy the long code at the end of its address. That is the folder ID.
2. Go to script.google.com, choose New project, and paste in the contents of `apps-script/forms-feed.gs`.
3. Open Project settings, then Script properties, and add a property named `FOLDER_ID` with the folder ID as its value.
4. Choose Run on `doGet` once and approve the permissions (Drive and Forms).
5. Choose Deploy, then New deployment, type Web app. Set "Execute as" to Me and "Who has access" to Anyone. Copy the web app address.
6. Paste that address between the quotes in `assets/js/forms-config.js` and publish the change.

What becomes public: only the title, description and link of open forms in that folder. Never responses, never other files. Do not put anything private in a form title or description. Forms in sub-folders are not included. If you edit the script later, use Deploy, then Manage deployments, then a new version.
## Adding French later

1. Create a `fr/` folder with copies of each page.
2. In each copy set `<html lang="fr">`, translate the text and change asset paths from `assets/` to `../assets/`.
3. Add `<link rel="alternate" hreflang="fr" href="fr/index.html">` to the English pages, and the reverse link to the French pages.
4. For events, add an `fr: { title: "...", description: "..." }` block to each event. French pages show it automatically.
5. Interface text for French pages (such as "Date to be announced") lives in the `UI.fr` section of `assets/js/main.js`.

## Publishing for free

### Option A: Netlify (simplest)
1. Create a free account at netlify.com.
2. Open "Sites", then drag the `site` folder onto the "Deploy manually" area.
3. Netlify gives you an address such as `risingroots-africa.netlify.app`. You can rename it under Site configuration, then Change site name.
4. To update, drag the folder again from the Deploys page.

### Option B: GitHub Pages
1. Create a free account at github.com and a new public repository, for example `risingroots-africa`.
2. Click "uploading an existing file" and upload the contents of the `site` folder (not the folder itself), including the `assets` folder.
3. Open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", branch `main`, folder `/ (root)`, and Save.
4. After a minute the site is live at `https://YOUR-USERNAME.github.io/risingroots-africa/`.

All links in the site are relative, so it works on either host and at any address. A custom domain can be added later in either service.

## Moving to Astro later

- Each `.html` page becomes a file in `src/pages/` (for example `about.html` becomes `src/pages/about.astro`).
- The header and footer, repeated in every page now, become `src/components/Header.astro` and `Footer.astro`.
- `assets/` moves to `public/assets/`.
- `events-data.js` can become a JSON file or an Astro content collection.
