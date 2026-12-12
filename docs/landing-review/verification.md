# Latest revision: text only

At the user’s request, removed all displayed photos and the interactive demo. The page now contains a short hero, unchanged waitlist and compact FAQ. Earlier screenshots and preview interaction results below describe superseded revisions. The text-only revision passes the production build including TypeScript and git diff --check; responsive browser checks have not been rerun for this revision. Not deployed.

# Flashbacks landing page redesign — 2026-12-09

Second pass uses the installed frontend-design skill. Rebuilt the stylesheet as a flat contact sheet, removed nested preview frames, the extra limitations section, duplicate recipient prose and the repeat CTA. Kept one short introduction, an unreleased label, the interactive photo selection, signup and four shorter FAQ disclosures. Screenshots reflect this second pass.

Second-pass checks: production build including TypeScript passed; git diff --check passed. Browser checks at 320, 390 and 1440px found no horizontal overflow. Space toggled photos; recipient review showed one photo to Maya; Enter confirmed the demo; zero selections disabled review; Enter expanded the FAQ. Local signup success and retryable error fixtures were rechecked. Reduced-motion rules explicitly suppress animations and transitions; this remains a source check, not OS emulation. No people were recruited for comprehension testing.

The feedback mapping below records the original rationale; the revised page expresses it in fewer words.

Implemented locally; not deployed. The initial worktree was clean. Only the landing page, interactive preview, stylesheet and this review folder changed. Signup, API storage, campaign source handling, fonts and existing photo assets are preserved.

## Feedback to change

| Feedback | Implemented response |
| --- | --- |
| PhilosophyNo7819: heavy reading | Removed the three duplicated walkthrough demos. One headline, short explanation and interactive example lead; details use native FAQ disclosures. |
| marcelkargul: recipients unclear | Preview names “You, Maya & Leo,” labels recipient controls “Send to,” and names recipients again in review. |
| isrealityinthemind: worthwhile filtering | FAQ explicitly names worthwhile photos and near-duplicates as unproven goals. Sample selection does not simulate a working filter. |
| ExpensiveBelt250 / iamsaikranthi: sender vs receiver | FAQ treats choosing photos and receiving without installing as separate unresolved problems. Links and chat export remain research suggestions. |
| aDaneInSpain2: behavioral evidence | The first FAQ states suggestions and filtering are untested and effort reduction needs testing. |
| bramantec: location visibility | Brief secondary detection explanation; FAQ explicitly leaves collection, storage, attendance/location visibility and reliability unresolved. Manual attendance is labeled a research suggestion. |

## Layout checks

Production build viewed in the browser at 320 × 780, 390 × 844 and 1440 × 1000. No horizontal overflow at any width (document scroll width equals viewport width). At mobile widths the preview precedes signup; desktop places it beside the headline and form. Existing cream, brown and yellow palette and Bricolage / DM Sans typography retained. Screenshots are sibling JPEG files.

## Interaction checks

- Space toggles a photo; selected count and yellow checkmarks update.
- Recipient checkboxes update the named recipient summary.
- Review accurately showed one selected photo to Maya after deselecting Leo.
- Demo confirmation shows that nothing was sent; “Try again” returns to selection.
- Zero photos and zero recipients disable review and provide guidance.
- Enter expands the native FAQ disclosure. Tab navigation reaches the header link; visible focus outline confirmed in desktop screenshot.
- Existing reduced-motion CSS removes button transition and active scaling. No new animation or scrolling motion was added. This was a source check; OS reduced-motion emulation was not exercised.

## Signup checks

Local proxy fixtures served the production page and intercepted only POST /api/waitlist. No real waitlist entries were written.

- Pending: Joining… and Saving your email… displayed.
- HTTP 200: success confirmation and read-only email displayed.
- HTTP 503: retryable error displayed and input became editable again.
- HTTP 429: specific wait-and-retry message displayed.
- /from/ig payload included source: "ig" for both success and failure fixtures.
- Backend persistence and a real launch email were not tested. API route and signup implementation remain unchanged.

## Build checks

npm run build passed, including TypeScript and static generation. git diff --check passed. React review: page stays a Server Component; only interactive state remains in the existing Client Component; photo buttons retain aria-pressed, recipients use labeled native checkboxes, and FAQs use native details/summary.

## Remaining product decisions and evidence

Photo filtering and near-duplicate quality; whether review saves effort; recipient installation and delivery; detection accuracy and battery use; location/attendance visibility; consent and people pictured; access/removal after sending; transfer quality; per-person album implementation and possible group albums; whether/how model training would occur.

No real-person comprehension testing was performed. To test the under-one-minute goal, show this version to new mobile visitors for 45–60 seconds, then ask what it suggests, who would receive the photos, whether it is available, and which claims remain unproven. Observe errors before claiming the feedback is resolved. Separately test suggestion usefulness behaviorally with real photo sets and manual selection as a comparison.

## Installed design skill

Anthropic skills/frontend-design installed at /Users/mihai/.codex/skills/frontend-design using the system skill installer. Available next turn; its instructions were read for this change.
