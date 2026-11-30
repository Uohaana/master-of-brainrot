# Master of Brainrot

## What this project is:

Master of Brainrot is a static meme website that I built with HTML, CSS and JavaScript. It has memes, deadpan copy, a phrase generator and different meme categories.

It is meant to be playful and a little chaotic. It is not trying to look like a normal corporate website.

![Master of Brainrot homepage](images2.png)

## What the website includes:

The homepage: It has a phrase generator that gives the user another insult or meme phrase.

The Meme Vault: It shows the meme content and lets the user filter it by category.

The Gallery: It shows the images in a gallery that can also be filtered.

The categories: `SON`, `SIGMA`, `67`, `DAB`, `GEN Z`, `GEN ALPHA` and `BRAINROT`.

The other pages: There are About and Contact pages that use the same design.

The responsive part: The website works on desktop, tablet and mobile screens.

The accessibility part: It has focus states, a skip-to-content link, lazy-loaded images and a fallback for unavailable images.

The deployment part: It can be hosted on Vercel as a static website and does not need a server.

## Why it matters:

I wanted to make a website that feels like somebody actually made it instead of using the same clean template again. The website is still simple to use even though the content is chaotic.

## Controls:

| Action | How |
| --- | --- |
| Browse pages | Use the navigation in the top bar |
| Get another phrase | Click **Generate another insult** on the homepage |
| Filter memes | Select a category on the Memes or Gallery page |
| Open an image | Click any gallery card |
| Skip navigation | Press `Tab`, then choose **Skip to content** |

## Running the project:

You need Python 3.8+ and a modern browser.

```bash
git clone https://github.com/Uohaana/master-of-brainrot.git
cd master-of-brainrot
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

There is also an npm command:

```bash
npm run dev
```

There is no compile step. `npm run build` is a no-op because the repository files are already the website.

## Project structure:

```text
.
├── index.html      Homepage and phrase generator
├── memes.html      Filterable meme vault
├── gallery.html    Filterable image wall
├── about.html      The reason behind the project
├── contact.html    Contact and collaboration page
├── styles.css      Shared visual system and responsive layout
├── main.js         Phrase generator, filters and gallery rendering
├── images.png      Local reaction image
├── images2.png     Local reaction image used in the README
├── assets/memes/   Local Gen Z, Gen Alpha and brainrot images
├── package.json    Dev and build commands
└── vercel.json     Static deployment configuration
```

## Making your own version:

The main content is inside `main.js`. The gallery data looks like this:

```js
const memeGalleryData = [
  {
    tag: 'SON',
    label: 'YOUR LABEL',
    image: 'https://example.com/your-image.jpg'
  }
];
```

To add content:

1. Add another phrase to `memePhrases`.
2. Add a new item to `memeGalleryData`.
3. Add a new `tag` if you need another category.
4. Add a matching filter button if you added a new category.

The main colors, shadows and spacing are near the top of `styles.css`.

## Image note:

Some of the older gallery images use URLs from Imgflip and Know Your Meme. The newer Gen Z, Gen Alpha and brainrot images are stored locally inside `assets/memes/`.

If this project is used publicly, replace any third-party images with images that you own or have permission to use. The JavaScript has a fallback so one missing image does not break the page.

## Important note:

This project is built with HTML, CSS and JavaScript by [Uohaana](https://github.com/Uohaana).

It uses the MIT License.
