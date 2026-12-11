# outside

This repository builds a small landing page for the manuscript. The published page links to the manuscript folders on GitHub; it does not copy the repository contents into the Vercel output.

## Deploy to Vercel

1. In Vercel, choose **Add New → Project** and import `niabbrown713-spec/outside` from GitHub.
2. Keep the project root set to the repository root. Vercel uses `vercel.json` to run `npm run build` and publish only the generated `public/` directory.
3. Select **Deploy**. Later pushes to the connected branch deploy automatically.

To preview the generated page locally, run `npm run build` and open `public/index.html` in a browser.
