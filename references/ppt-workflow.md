# PPT workflow

## 1. Intake and audit

1. Render the complete source PPTX/PDF to images before editing.
2. Extract and inspect embedded images, speaker notes, and linked media.
3. Build a slide trace with: page, source message, visible message, evidence, and unresolved issue.
4. When the user works one page at a time, preserve approved pages and update the trace instead of rebuilding the full deck repeatedly.

## 2. Narrative design

- Open with a person, tension, or decision—not a product feature list.
- Move from personal experience to shared problem, then mechanism, evidence, offer, and action.
- Give each slide one claim and one reason to believe it.
- Use section dividers to create pauses.
- Put detailed explanation in speaker notes; keep the slide readable from the back of a room.
- For a 45-minute talk, reserve time for examples and pauses rather than maximizing slide count.

Useful slide roles:

- identity and credibility;
- problem or tension;
- product origin;
- mechanism or framework;
- evidence-rich case;
- synthesis;
- commercial offer;
- process and qualification;
- philosophical or emotional close;
- final CTA.

## 3. Evidence pages

- Use three or more visual beats for important cases: source, interaction/process, and outcome.
- Put dates, platform names, sample scope, or source labels near claims that can be challenged.
- Prefer screenshots, product UI, official pages, and first-party records over decorative diagrams.
- Do not present an illustrative image as customer evidence.

## 4. Implementation route

### Pixel-faithful web/PPT route

1. Use one 1920×1080 HyperFrames scene per slide and one scene manifest as the page order for HTML, screenshots, PPTX, and MP4.
2. Keep media local and deterministic.
3. Regenerate slide screenshots after every accepted source change.
4. Export those current screenshots to the PPTX.
5. Re-import and render the PPTX; compare the changed pages with the source screenshots.

This route optimizes fidelity and speed but produces flattened slides. State that limitation when editability matters. A slideshow MP4 made from completed slide screenshots is a static preview with transitions, not a render of the webpage's GSAP animation; label it accurately.

### Native editable route

Use the Presentations skill and native text, shapes, tables, and images. Follow a supplied source deck as the template. Use screenshot comparisons to verify that native objects still match the approved design.

Do not hardcode personal project roots, Chrome binaries, or runtime paths when a project-relative or detected path will work.

## 5. Offer and process slides

Show customer decisions, not every internal production task. A concise service flow normally includes:

`需求面谈 → 脚本/分镜确认 → 制作 → 初稿审阅 → 优化交付`

State assumptions next to schedule promises: materials complete, one decision owner, timely consolidated feedback, and no major direction change. Put detailed responsibilities and revision definitions in the contract.

## 6. Revisions

- Map annotation screenshots to the slide number and exact DOM/PPT object before changing anything.
- When the user says “remove this,” delete only the marked element and inspect the resulting whitespace.
- When replacing an image, preserve the semantic role and check crop at final size.
- After a text update, compare the latest deck against the user's source wording, not memory.

## 7. Delivery

Produce versioned filenames. Return the latest PPTX and optional MP4, cite important web sources, and cite only the final presentation artifact in the Codex app response.
