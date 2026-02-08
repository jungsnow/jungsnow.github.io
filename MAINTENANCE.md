# Personal Site Maintenance Guide

## Project layout
- `index.html`: homepage content (sections, links, writing list)
- `styles.css`: site styling
- `script.js`: small interactions
- `posts/`: individual post pages
- `posts/_template.html`: copy this when creating a new post

## Publish a new post
1. Duplicate the template file.
   - Copy `posts/_template.html` to `posts/your-post-slug.html`.
2. Update the post content in the new file.
   - Update `<title>`, `<h1>`, summary, publish date, and body.
3. Add the new post to the homepage.
   - In `index.html`, add a new item in the Writing list that links to `posts/your-post-slug.html`.
4. Open the file locally and verify layout.
   - Confirm links work and spacing looks good on mobile and desktop.

## Edit an existing post
1. Open the post file in `posts/` and edit the content.
2. If you change the title or date, update the matching entry in `index.html`.
3. Refresh the browser to confirm the changes.

## Link and decorate each post
- Use relative links from the homepage: `posts/your-post-slug.html`.
- Include a short summary in the post header and a clear publish date.
- Use the existing styles in `styles.css`:
  - `.meta` for publish info.
  - `.post` for the main article wrapper.
  - `blockquote` for pull quotes.
- Add new decorations in CSS as you need them. Examples:
  - A hero image class and a max-width for images.
  - A callout box for notes or sidebars.

## Enhance the frontend later
- Add a simple build step if you want Markdown posts.
- Split the CSS into a small system of tokens (colors, spacing, type scale).
- Create reusable HTML snippets for the header, footer, and post layout.
- Add a light analytics option and a privacy-first cookie notice if needed.

## Keep the website consistently up
- Use a static host with a stable deployment pipeline.
- Keep the domain on auto-renew and ensure HTTPS stays enabled.
- If you use GitHub Pages, keep Actions enabled or add a `.nojekyll` file
  at the root to avoid Jekyll build issues with pure static sites.
- Periodically open the live site on mobile and desktop to catch layout
  regressions.

## Deployment options
Choose one of these approaches and keep it consistent.

### Option A: GitHub Pages (simple, free for static sites)
1. Push this repository to GitHub.
2. In GitHub repo Settings, open Pages.
3. Set "Source" to Deploy from a branch, then select your branch and root folder.
4. GitHub will build and publish the site.

### Option B: Netlify (great preview deploys)
1. Import the repository from your Git provider.
2. Use the default build settings for a static site.
3. Publish and optionally connect a custom domain.

### Option C: Vercel (fast, simple Git imports)
1. Import the repository from your Git provider.
2. Keep the default settings for a static site.
3. Deploy and connect a custom domain if desired.

## Suggested workflow
1. Edit content locally.
2. Commit changes.
3. Push to the main branch.
4. Let your host deploy automatically.
