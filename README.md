# Official LeizCine Web

Official LeizCine product website, built with Next.js App Router and React. Uses supplied LeizCine assets and original grading references; this is not a mirror of another vendor's website.

## Local development

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:4176/official-leizcine-web/.

## Build and publish

```powershell
npm run build
npm run typecheck
npm run start
```

The static export in `out/` is intentionally tracked for cPanel hosting. Rebuild before every release and include both source and the regenerated `out/` in your commit. The hosting server serves the export without a running Node.js process. Never commit `node_modules`, `.next`, or environment secrets.

The cPanel-managed clone is kept outside the public web root (`repositories/official-leizcine-web`). The checked-in `.cpanel.yml` deploys only the contents of `out/` to the dedicated document root `$HOME/public_html/official-leizcine-web`. The site is served at https://lazpwbkez.com/official-leizcine-web/ as a subdirectory of the primary domain. Create the dedicated directory first in cPanel File Manager; the deployment intentionally refuses to run until the directory exists. Existing unrelated sites and files outside this directory are not touched.

After pushing a release, open cPanel > Git Version Control > official-leizcine-web > Manage > Pull or Deploy. Click **Update from Remote**, confirm the HEAD commit matches GitHub, then click **Deploy HEAD Commit**. Verify the live HTTPS website. The script does not delete files from the destination, so obsolete generated assets may be retained.

QA media and roadmap previews are not claims of public release availability. All short videos are silent excerpts from supplied material; grading assets are unchanged.

