# How to Add Images and Links to Projects

All project data lives in **`data/projects/index.ts`**. Each project has an `images` array and a `links` array that you can edit.

---

## Adding images

1. Put your image files in the project (e.g. `public/assets/images/projects/` or any folder under `public/`).
2. Open **`data/projects/index.ts`** and find the project you want to edit.
3. In that project’s **`images`** array, add or change entries like this:

```ts
images: [
  { src: '/assets/images/projects/my-hero.jpg', alt: 'Brief description for accessibility' },
  { src: '/assets/images/projects/screen-1.png', alt: 'Homepage screenshot' },
  { src: '/assets/images/projects/screen-2.png', alt: 'Checkout flow' },
],
```

- **First image** = large “featured” image at the top of the project detail page.
- **Rest of the images** = shown in the “Gallery” section below.
- **`src`** = path from the **`public`** folder (e.g. file at `public/assets/images/photo.jpg` → use `'/assets/images/photo.jpg'`).
- **`alt`** = short description (good for accessibility and SEO).

You can have as many images as you want. Leave the array empty if a project has no images.

---

## Adding links

In the same project in **`data/projects/index.ts`**, edit the **`links`** array:

```ts
links: [
  { label: 'View live site', href: 'https://example.com', openNewTab: true },
  { label: 'Case study (PDF)', href: '/files/case-study.pdf', openNewTab: true },
  { label: 'App listing', href: 'https://apps.shopify.com/your-app', openNewTab: true },
],
```

- **`label`** = text shown on the button (e.g. “View live site”, “Case study”).
- **`href`** = full URL (`https://...`) or path to a file in `public/` (e.g. `'/files/report.pdf'`).
- **`openNewTab`** = `true` opens the link in a new tab; `false` or omitting it opens in the same tab.

Links appear in the sidebar on the project detail page. You can add as many as you need.

---

## Adding a new project

1. In **`data/projects/index.ts`**, add a new object to the **`PROJECTS`** array with:
   - **`slug`** – URL-friendly id (e.g. `'my-new-project'`) → page will be `/project/my-new-project`
   - **`title`** – shown as the project name
   - **`shortDescription`** – used on project cards
   - **`cardImage`** – `{ src, alt }` for the card thumbnail
   - **`overview`** – optional array of `{ subHeading, heading }` (e.g. Client, Category, Date)
   - **`intro`** – array of strings (paragraphs for “About this project”)
   - **`highlights`** – array of `{ title, description }`
   - **`images`** – array of `{ src, alt }` (detail page featured + gallery)
   - **`links`** – array of `{ label, href, openNewTab? }`

2. Save the file. The new project will show on the Project list page and at `/project/<slug>`.
