# Master of Brainrot

### A tiny internet clubhouse for people who think a little chaos makes the best first impression.

Master of Brainrot is a loud, playful static website built around memes, deadpan copy, and the very serious belief that a brand should have a pulse. It is part meme vault, part creative studio landing page, and part proof that a page can be useful without acting like a corporate brochure.

<img width="850" alt="Master of Brainrot homepage" src="images2.png" />

The project is intentionally lightweight: plain HTML, CSS, and JavaScript, with no framework ceremony and no build pipeline to babysit.

## What is inside

- A personality-led homepage with a live meme phrase generator
- Meme Vault and Gallery pages with 100+ reactions
- Filterable meme categories: SON, SIGMA, 67, DAB, GEN Z, GEN ALPHA, and BRAINROT
- About and Contact pages that keep the same visual language
- Responsive layout for desktop, tablet, and mobile screens
- Accessible focus states, skip navigation, lazy-loaded gallery images, and image fallbacks
- Vercel-ready static hosting with no server required

## Controls

| Action | How |
| --- | --- |
| Browse pages | Use the navigation in the top bar |
| Shuffle the vibe | Click **Generate another insult** on the homepage |
| Filter the vault | Choose a category on the Memes or Gallery page |
| Open an image | Click any gallery card |
| Skip navigation | Press `Tab`, then choose **Skip to content** |

## Run it locally

### Requirements

- Python 3.8+ or any static file server
- A modern browser

### Start the site

```bash
git clone https://github.com/Uohaana/master-of-brainrot.git
cd master-of-brainrot
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000).

You can also use the included npm script:

```bash
npm run dev
```

There is no compile step. `npm run build` is intentionally a no-op because the deployable output is the repository itself.

## Project map

```text
.
├── index.html      # Homepage and live meme meter
├── memes.html      # Filterable meme vault
├── gallery.html    # Filterable image wall
├── about.html      # The why behind the project
├── contact.html    # Contact / collaboration page
├── styles.css      # Shared visual system and responsive layout
├── main.js         # Phrase generator, filters, gallery rendering
├── images.png      # Local reaction image
├── images2.png     # Local reaction image used in project materials
├── assets/memes/   # Local Gen Z, Gen Alpha, and brainrot meme images
└── vercel.json     # Static deployment configuration
```

## Making it your own

The easiest way to make a new version is to edit the content arrays near the top of `main.js`:

```js
const memeGalleryData = [
  {
    tag: 'SON',
    label: 'YOUR LABEL',
    image: 'https://example.com/your-image.jpg'
  }
];
```

Add a phrase to `memePhrases`, or add a new `tag` value and matching filter button if your version of the internet has developed a new dialect.

The visual tokens live at the top of `styles.css`, so colors, shadows, and spacing can be tuned without hunting through every component.

## A small note on the images

The original gallery still contains a few image URLs from Imgflip and Know Your Meme. The new Gen Z, Gen Alpha, and brainrot wave uses local files in `assets/memes/`, so those cards keep working without depending on a remote meme API. If you fork the project for a public launch, replace any third-party assets with images you own or have permission to use. The JavaScript includes a graceful fallback so one unavailable image does not break the page.

## Why it exists

Because “clean and modern” is not the same thing as memorable. This project started as an experiment in making a web experience that feels like a person made it: a little self-aware, slightly overconfident, and still clear enough to use.

It is not trying to be the final word on internet culture. It is trying to make you grin before you reach the call to action.

## Credits

Built with HTML, CSS, and JavaScript by [Uohaana](https://github.com/Uohaana).

Licensed under the MIT License.
