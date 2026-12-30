# Santhosh M portfolio
Use Node 22.12+ or Node 24. Run npm ci and npm run dev.
Run npm run build to regenerate dist. Deploy the contents of dist at the domain root.
Routes use #vasthraa and #medical so static hosting works without redirects.
Edit src/content.js for project and skills data, src/main.jsx for page copy, src/style.css for design and public for portrait and résumé.
The résumé contains personal contact details. Review it before publishing.

## Preview artwork
The project cards use illustrative mockups. The fashion photo in `public/vasthraa.webp` was created with the built-in image generation tool and converted to WebP for the site. The medical chart uses sample data.

The final image prompt was

> Wide 2:1 editorial fashion photograph for a boutique Indian clothing store. A South Asian woman in her thirties with dark hair in a loose bun, small sculptural gold earrings and a richly textured rust red silk sari with an embroidered gold border, looking toward the left in profile. Waist up portrait on the RIGHT third with room above the head. Flowing fabric toward right edge. The entire LEFT HALF is empty softly sunlit warm sand plaster wall with a diagonal architectural shadow. Refined contemporary campaign art direction, earthy tones, realistic film texture. No text, no logos, no graphics.
