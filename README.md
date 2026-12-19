# SIC — Student Interest Clubs

Arabic-first, RTL website for the SIC initiative. React 19, Next.js App Router-compatible components, Tailwind CSS 4 and the Sites Vinext runtime.

## Source
- `app/page.tsx`: complete landing page, ordered Clubs → Supporting Teams → Leaders.
- `app/globals.css`: responsive design tokens and visual system.
- `components/sic/`: navigation, searchable club directory, icons, headings and progressive scroll reveal.
- `lib/sic-content.ts`: grounded directory data and Arabic/English search normalization.
- `public/`: preserved original logo, SIC archive photograph, self-hosted Noto Sans Arabic and Inter in 400/600/700.
- `CONTENT_REVIEW.md`: exact sources, proposed design decisions and content that still needs confirmation.

## Development

Install using the Sites dependency helper. `pnpm dev` runs the development app; `pnpm build` produces the deployment output. `node node_modules/typescript/bin/tsc --noEmit` checks TypeScript.

No database, backend signup, generated testimonials or invented institution statistics. The published initial site is owner-private for review. The working club directory supports Arabic diacritics, alef variants, English case-insensitive search, category filters and no-result/reset behavior.

## Review

TypeScript and filter/content assertions pass. The responsive CSS targets 320px and above. Browser and real-device interaction QA were not available in this environment and still need review. Missing official content is listed in CONTENT_REVIEW.md.
