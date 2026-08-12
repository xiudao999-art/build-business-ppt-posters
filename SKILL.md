---
name: build-business-ppt-posters
description: Create, redesign, revise, and quality-control business PowerPoint decks and 9:16 promotional posters from PPTX, DOCX, PDF, video, image, or pasted-text sources. Use when Codex must preserve source content while improving storytelling and visual hierarchy; follow an existing deck or poster style; build a white/black/orange evidence-led visual system; source or extract case-study imagery; produce pixel-faithful HyperFrames web slides, PPTX, PNG/JPG/PDF posters, or MP4 previews; or make screenshot-directed revisions and verify final exports.
agent_created: true
---

# Build Business PPTs and Posters

Turn business material into presentation-ready visual communication. Share one content, asset, and quality-control system across 16:9 decks and 9:16 posters, then branch only where the formats differ.

## Route the task

Choose one route before editing:

1. **Existing PPTX, HTML deck, or poster**: treat it as the visual reference. Preserve unrelated content, typography, layout logic, and user assets.
2. **Pixel-faithful PPT matching a web composition**: use HyperFrames as the source of truth and export rendered slide images into PPTX. State that the slides are flattened unless the user asks for editability.
3. **Editable native PPTX**: use the Presentations skill and native PowerPoint elements. Do not flatten the slide merely for convenience.
4. **9:16 poster**: design at 1080×1920 unless the user gives another size. Optimize for phone reading and QR conversion.
5. **Both PPT and poster**: share the source ledger, design tokens, copy decisions, and image library. Do not invent two separate brands.

Use the user's reference before the default style. When no stronger reference exists, use the bundled white/black/orange system in `assets/white-orange-tokens.css`.

## Load the required guidance

- For a PPT task, read `references/ppt-workflow.md`, `references/design-system.md`, `references/asset-and-evidence.md`, `references/quality-control.md`, and `references/layout-patterns.md`.
- For a poster task, read `references/poster-workflow.md`, `references/design-system.md`, `references/asset-and-evidence.md`, and `references/quality-control.md`.
- For a combined task, read all six references.
- Also use the Presentations skill for PPTX creation or editing.
- Read HyperFrames and Slideshow skills before authoring or changing a HyperFrames composition.
- Use Media Use for local media resolution and treatment; use Imagegen only for visuals that cannot be sourced or extracted appropriately.

## Core workflow

### 1. Inspect before designing

- Inventory all supplied files with `rg --files`.
- Render and inspect every source slide or page; extract embedded PPTX/DOCX media when useful.
- Inspect videos with `ffprobe` and contact sheets before choosing frames.
- Resolve Windows attachment paths under `/mnt/c/Users/...`; an app-level "file not found" message is not proof the file is absent.
- Record existing user changes and avoid overwriting unrelated work.

### 2. Build a content trace

For each slide or poster zone, record:

- source idea;
- audience-facing message;
- visual evidence;
- speaker note or omitted detail;
- confirmation needed from the user.

Keep visible copy audience-facing. Move internal notes, caveats, detailed contract terms, and talk tracks into notes or supporting documents.

### 3. Create the visual plan

- Give each slide or poster region one job.
- Use images as evidence, examples, or visual proof—not filler.
- Prefer one strong composition over a dense grid of interchangeable cards.
- Keep chapter dividers minimal; if the original artwork already carries the title, do not add a competing title layer.
- Search or generate only after defining the crop, aspect ratio, and semantic role of each image.

### 4. Build and version

- Freeze all web assets locally before render. Never depend on remote images in the final composition.
- Use a single source of truth for web slides and derived PPTX/MP4 outputs.
- Export new numbered versions; do not overwrite the last accepted deliverable.
- When updating filenames, change every export, verification, and preview script consistently.

### 5. Quality-control in the correct order

Always follow this sequence for pixel-faithful decks:

1. edit the source composition;
2. regenerate every slide screenshot;
3. inspect the changed slides and the full contact sheet;
4. export PPTX from the fresh screenshots;
5. re-import/render the PPTX and inspect it again;
6. export MP4 if requested;
7. run structural and decode checks.

Never export from stale screenshots. Run the cross-platform `node scripts/verify-exports.mjs` for deterministic file checks. Use `scripts/verify-exports.sh` only as a Bash-compatible fallback.

### 6. Handle revision screenshots precisely

- Open the annotation image and identify the exact slide, element, and requested motion or deletion.
- Use text search to find the source element.
- Change only the requested target unless the layout cannot remain valid.
- Re-render that slide and confirm no collateral movement, wrapping, or crop changes.

## Non-negotiable standards

- Preserve source meaning; shorten before shrinking type.
- Keep titles intended for one line on one line.
- Avoid generic robots, holograms, handshakes, anonymous "hero on a mountain," and unrelated stock imagery.
- Label visual samples when they could be mistaken for actual client work.
- Keep provenance for important internet material and cite it in the final response.
- Do not expose bank data, signatures, QR codes, private messages, or personal identifiers without explicit need.
- Do not claim all AI work is automatic; show where human/client confirmation remains essential.
- Do not deliver until every slide or poster has been visually inspected at its final aspect ratio.

## Delivery

Return only the final user-facing files, the material changes, and relevant sources. Link the final PPTX, poster, or MP4 using absolute paths. Keep scratch captures, source ledgers, and QA files internal unless requested.
