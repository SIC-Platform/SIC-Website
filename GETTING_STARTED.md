# SIC website source export

This archive contains the current SIC website source, images, logo, local fonts, package manifest and dependency lockfile.

## Run locally
1. Install Node.js 22.13 or newer and pnpm 11.25.0.
2. Open a terminal inside this SIC_Website folder.
3. Run: pnpm install
4. Run: pnpm dev
5. Open the local URL printed by the development server.

Run pnpm build to create a production build. The project uses React and Next.js-compatible App Router APIs with the Sites Vinext runtime.

Dependencies are installed separately; node_modules and Git history are not included. The existing hosted website has not been changed by this export.

See README.md for source organization and CONTENT_REVIEW.md for content notes.
