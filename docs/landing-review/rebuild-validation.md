# Flashbacks complete landing rebuild — December 9, 2026

This report applies to the rebuilt lilac page and `rebuilt-*.png` screenshots. Older reports and screenshots in this folder describe superseded designs. Not deployed.

## Visual hierarchy

A direct headline and large dinner photograph introduce the idea. A sample suggestion names Maya and Leo immediately. A compact evening story leads to the central interactive review. Planned proximity detection and friend albums follow, then native FAQ disclosures and one email form. Pale lavender, plum and a small lime selection accent replace the prior palette and structure. Local Bricolage and DM Sans fonts are retained as assets. Existing licensed Pexels photos are reused; credits are in README.md.

## Layout checks

Headless Chrome: 1440 × 900, 768 × 900, 390 × 900, 320 × 900. Document scroll width equals viewport width at every size. Respective page heights: 3700, 3444, 4344, 4539px. Desktop and 320px screenshots were visually inspected; mobile line-break spacing was corrected. All photo assets were loaded before the final screenshots.

## Interaction checks

- Space toggles the focused photo button and updates aria-pressed and selection count.
- Recipient checkboxes change the review. Tested two exact photos for Maya with Leo excluded.
- Review renders the actual selected images and their labels, with no send action or upload.
- Back restores selection. Zero selected photos disables review and shows guidance.
- FAQ disclosure activation opens the answer. The automated keyboard FAQ check did not complete; native details/summary semantics are retained, but do not count that as a passed keyboard test.
- Review headings receive programmatic focus when changing stages.
- Signup 503 error and 200 success were intercepted fixtures, with campaign source `ig` verified in both request payloads. No real email was submitted. Live Blob persistence was not tested.
- Reduced-motion emulation confirms computed scroll behavior is auto.

## Accessibility and performance review

Visible focus styles, native checkbox/accordion controls, button pressed states, explicit email label, status announcements, disabled empty-review action, 44px minimum recipient controls and responsive photo controls. Plum buttons on white and pale lavender use high contrast; secondary text uses #6b6374. This is a source/visual review, not a full assistive-technology audit. Next Image responsive sizes, hero preload, lazy secondary images and local font swap are used. The page stays server-rendered except for interactive selection and the existing signup component. No extra runtime libraries added.

## Product decisions still open

Suggestion usefulness and accuracy are untested. Detection reliability, battery impact, location-data storage and visibility, consent of people pictured, sharing permissions, recipient access, deletion after sending and receiving without the app remain unresolved. Per-friend albums are planned; group albums, web links, chat export and transport choices are not presented as committed functionality. No launch date, platform claim, testimonial or performance claim is made.

## Build

Production build and TypeScript pass. git diff --check passes. Existing API route and campaign handling are unchanged. No deployment performed.
