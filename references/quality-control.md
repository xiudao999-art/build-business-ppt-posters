# Quality-control checklist

## Contents

1. Source and copy
2. Visual inspection
3. Pixel-faithful export order
4. PPTX, MP4, and poster checks
5. Common failures

## 1. Source and copy

- Compare each final page with the latest approved source text.
- Confirm names, dates, prices, schedules, quantities, and claims.
- Remove production notes and placeholders from audience-facing copy.
- Keep detail in notes or contracts when it would make the slide unreadable.
- Confirm section dividers, page numbers, and labels match the current sequence.
- Lock stages in order: content approval → media/rights approval → style approval → export. After a stage is approved, do not reopen it casually while fixing a later stage.

## 2. Visual inspection

- Inspect every page at full resolution and in a contact sheet.
- Check title wrapping, clipping, accidental overlaps, and canvas overflow.
- Audit all visible text and images; do not rely on a stale selector whitelist that misses newly added components.
- Check that image crops retain the proof-bearing subject.
- Verify contrast on projectors and phone screens.
- Look for repeated images, mismatched color temperature, and inconsistent radii.
- Confirm all QR codes, portraits, and logos are the intended files.
- Ensure annotations, browser chrome, scrollbars, and temporary overlays are absent.

## 3. Pixel-faithful export order

Use this exact order:

1. edit HTML/CSS and local assets;
2. regenerate the full slide/poster screenshot set;
3. inspect changed pages;
4. export PPTX or media from those fresh screenshots;
5. re-import/render the PPTX;
6. inspect the re-rendered output;
7. export MP4 from the same fresh source;
8. run structural checks.

The most dangerous failure is exporting a new filename from old screenshots. A successful export command does not prove the content is current.

## 4. File checks

Use the cross-platform validator:

```bash
node scripts/verify-exports.mjs \
  --pptx /absolute/path/deck.pptx \
  --mp4 /absolute/path/preview.mp4 \
  --poster /absolute/path/poster.png
```

Use `scripts/verify-exports.sh` only when a Bash/GNU toolchain is already available.

Additionally:

- Count PPTX slides after re-import.
- Run `unzip -t` on PPTX.
- Render the PPTX to images and inspect changed pages.
- Run `ffprobe` and a complete FFmpeg decode on MP4.
- Confirm poster dimensions and scan its QR code.
- Confirm final filenames carry the intended version.
- Keep the release folder clean: final deliverables and a manifest only; isolate lock files, scratch renders, and obsolete versions.

## 5. Common failures and repairs

| Failure | Repair |
|---|---|
| Text does not match the user's original wording | Build a slide-by-slide source trace and compare the latest source, not memory. |
| User marks an element but the wrong object moves | Inspect the attachment, identify the exact DOM/PPT object, and modify only that target. |
| App says a clipboard attachment is missing | Check the actual Windows temp path through `/mnt/c/Users/...` before requesting re-upload. |
| Internet image disappears in export | Download and freeze the asset locally; never render from a remote URL. |
| Image is attractive but semantically weak | Replace it with evidence or a process image that supports the page claim. |
| Poster looks fine on desktop but unreadable on phone | Render at 25% size, enlarge body copy, simplify credentials, and expand the QR block. |
| PPTX has the new filename but old page content | Regenerate screenshots before export, then re-import and visually compare. |
| A commercial process becomes contract-level detail | Show customer confirmation milestones; move exact responsibilities and exceptions to the contract. |
| Brand footage implies a customer relationship | Add a visible `视觉样片` label and a concise disclaimer. |
