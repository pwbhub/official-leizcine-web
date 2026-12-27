# Official LeizCine Web

Official LeizCine product website, built with Next.js App Router and React. Uses supplied LeizCine assets and original grading references; this is not a mirror of another vendor's website.

## Local development

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:4176.

## Build and publish

```powershell
npm run build
npm run typecheck
npm run start
```

The static export in `out/` is intentionally tracked for cPanel hosting. Rebuild before every release and include both source and the regenerated `out/` in your commit. The hosting server serves the export without a running Node.js process. Never commit `node_modules`, `.next`, or environment secrets.

After pushing a release, open the cPanel Git Version Control repository, update from remote, and deploy the HEAD commit once its deployment configuration and document root are set.

QA media and roadmap previews are not claims of public release availability. All short videos are silent excerpts from supplied material; grading assets are unchanged.
