# Santhosh M portfolio

## Static hosting

Review the contact details in `public/resume.pdf` and the email in `src/content.js` before publishing. Both will be public.

For a host that builds from Git, use the repository root and these settings.

| Setting | Value |
| --- | --- |
| Node.js | 24 |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Publish directory | `dist` |

For manual deployment, upload the **contents** of `dist/` or extract the latest `portfolio.zip` into the host's public directory. Keep `index.html` at the top level alongside `assets/` and `stack/`. The ZIP is a snapshot. After edits, rebuild and upload the new files.

The site works at a domain root or a subdirectory such as `/portfolio/`. Use HTTPS for the copy-email button.

## Search and sharing

Vite renders the homepage and the case studies into HTML at build time. Publish all of `dist/`, including `vasthraa.html`, `medical.html`, `robots.txt` and `sitemap.xml`. Serve those files directly. The homepage still opens case studies in dialogs and supports existing `#vasthraa` and `#medical` links.

The canonical site URL is `https://santhosh-portfolio.amplify.app/`. If it changes, update `base` in `src/render.jsx` (include the trailing slash) and rebuild. Project titles and descriptions live in `src/content.js`. The 1200 × 630 sharing image in `public/social-preview.jpg` is a screenshot of the portfolio header.

## Local development

Use Node 24 (specified in `.nvmrc`) or Node 22.12+. Run `npm ci` and `npm run dev`. To check the production site, run `npm run build` followed by `npm run preview` and open the local URL it prints.

Edit `src/content.js` for project and skills data, `src/main.jsx` for page copy, `src/style.css` for design and `public/` for the portrait and résumé.

## Preview artwork
The project cards use illustrative mockups. The fashion photo in `public/vasthraa.webp` was created with the built-in image generation tool and converted to WebP for the site. The medical chart uses sample data.

The final image prompt was

> Wide 2:1 editorial fashion photograph for a boutique Indian clothing store. A South Asian woman in her thirties with dark hair in a loose bun, small sculptural gold earrings and a richly textured rust red silk sari with an embroidered gold border, looking toward the left in profile. Waist up portrait on the RIGHT third with room above the head. Flowing fabric toward right edge. The entire LEFT HALF is empty softly sunlit warm sand plaster wall with a diagonal architectural shadow. Refined contemporary campaign art direction, earthy tones, realistic film texture. No text, no logos, no graphics.
