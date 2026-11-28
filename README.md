# Master of Brainrot

A small meme site for people who think a little chaos is better than another perfectly polished landing page.

I built Master of Brainrot as a loud, playful static site with memes, deadpan copy, and a live phrase generator. It is part meme vault and part landing page, but mostly it is an excuse to make something that does not look like every other “clean and modern” website.

![Master of Brainrot homepage](images2.png)

It is plain HTML, CSS, and JavaScript. There is no framework or build pipeline to set up.

---

## What it can do

- Generate a new insult or meme phrase from the homepage
- Browse the Meme Vault and Gallery
- Filter memes by `SON`, `SIGMA`, `67`, `DAB`, `GEN Z`, `GEN ALPHA`, and `BRAINROT`
- Open gallery cards and inspect the images
- Keep the same visual language across the About and Contact pages
- Work on desktop, tablet, and mobile screens
- Provide visible focus states and a skip-to-content link
- Lazy-load gallery images and fall back gracefully when an image is unavailable
- Deploy directly to Vercel as a static site

---

## Controls

| Action | How |
| --- | --- |
| Browse pages | Use the navigation in the top bar |
| Shuffle the vibe | Click **Generate another insult** on the homepage |
| Filter the vault | Choose a category on the Memes or Gallery page |
| Open an image | Click any gallery card |
| Skip navigation | Press `Tab`, then choose **Skip to content** |

---

## Running it locally

You need Python 3.8+ and a modern browser. Any static file server will work.

```bash
git clone https://github.com/Uohaana/master-of-brainrot.git
cd master-of-brainrot
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

There is also a tiny npm shortcut:

```bash
npm run dev
```

There is no compile step. `npm run build` is intentionally a no-op because the files in the repository are already the deployable site.

---

## Project layout

```text
.
├── index.html      homepage and live meme meter
├── memes.html      filterable meme vault
├── gallery.html    filterable image wall
├── about.html      the why behind the project
├── contact.html    contact and collaboration page
├── styles.css      shared visual system and responsive layout
├── main.js         phrase generator, filters, and gallery rendering
├── images.png      local reaction image
├── images2.png     local reaction image used in project materials
├── assets/memes/   local Gen Z, Gen Alpha, and brainrot images
└── vercel.json     static deployment configuration
```

---

## Making your own version

Most of the fun is in `main.js`. The content arrays near the top control the gallery:

```js
const memeGalleryData = [
  {
    tag: 'SON',
    label: 'YOUR LABEL',
    image: 'https://example.com/your-image.jpg'
  }
];
```

Add a phrase to `memePhrases`, or add a new `tag` and matching filter button if the internet invents another dialect.

The main design tokens are at the top of `styles.css`, so colours, shadows, spacing, and other visual decisions can be changed without hunting through every page.

---

## A note about the images

The original gallery still includes a few image URLs from Imgflip and Know Your Meme. The newer Gen Z, Gen Alpha, and brainrot images live locally in `assets/memes/`, which keeps those cards working without a remote meme API.

If you fork this for a public launch, replace third-party images with assets you own or have permission to use. The JavaScript includes a fallback so one missing image does not take down the whole page.

---

## Why it exists

Because “clean and modern” is not the same thing as memorable.

I wanted the site to feel like someone had actually made it, instead of filling in a generic template. It is not trying to explain internet culture or be the final word on memes. If it makes you grin before you reach the call to action, it has done its job.

---

## Credits

Built with HTML, CSS, and JavaScript by [Uohaana](https://github.com/Uohaana).

MIT licensed.
