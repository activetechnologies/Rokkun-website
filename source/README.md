# Approved page snapshots

`approved-pages/<page-id>/` holds each page exactly as it was approved and published as a claude.ai artifact on
21 Dec 2026 (index.html plus its ds/ files and local images). The source artifact of each page is in
`src/config/routes.ts` (`sourceArtifact`).

They are the record of what was signed off, and the input the importer used once to create the site. The site in
`src/` and `assets/` is now the source of truth: edit there, never here. The visual comparison against these snapshots
(`tools/compare`, see AGENTS.md) shows any drift from the approved look.

AI strategy has no snapshot here: the page was redesigned on 24 Dec 2026 and the earlier design was deleted at Akshay's request.
Its `sourceArtifact` is the preview of the new design.
