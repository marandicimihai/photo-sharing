# Landing-page action plan · 8 December 2026

Source: [Action plan](https://docs.google.com/spreadsheets/d/1jTH5adEDsOlwpRIiASjGwE66wdhaFjgJM3HBHE5nhow/edit#gid=920615).

## Proposed sharing decisions (A01)

These proposals need Mihai's decision and user testing. They are not implemented app behavior or guarantees.

| Question | Proposal | Still to decide |
| --- | --- | --- |
| Who selects recipients? | Sender reviews and chooses named friends. | Eligibility and access rules, including non-app recipients. |
| Who confirms sending? | Sender sees photo count and recipients before confirmation. | Final confirmation design and technical enforcement. |
| Who can access photos? | Selected recipients would receive the chosen photos. | Hosting, authentication, forwarded links and downloaded copies. |
| Can a photo be removed? | Allow removing suggestions before sending. | Deleting one's copy versus revoking access; downloaded copies may remain. |
| Do people pictured approve? | Treat pictured-person consent separately from sender confirmation. | Approval flow and handling objections; sender confirmation alone does not establish consent. |
| What proximity data is collected? | Request permissions with a clear explanation. | Data fields, retention, server processing, frequency and deletion. |

## Implemented page work

- A02: photos and intended friends appear together immediately below the headline. Mechanism follows in a smaller paragraph. Hero, walkthrough and metadata explicitly describe a planned app.
- A05: sample-photo demo supports selecting/removing photos, choosing/removing recipients, reviewing count and names, going back and confirming a local demo. Empty photo or recipient selections prevent review. No network sharing or camera-roll access.
- A04/A06/A08: FAQ separates detection's install requirement from unresolved receiving requirements; manual invites are exploratory; permission behavior, quality and post-send controls are explicitly unverified.
- A07/A09: retain dated hangout, per-friend album concept, one-color headline, signup CTA and three-step layout. Existing sample photos remain because they explain selection; they are labelled as concept/sample imagery, not app screenshots.
- A10: retain current headline; curve/opacity treatment remains optional pending comprehension evidence.

## Verification and remaining work

Production build and TypeScript pass. Browser checks are recorded below after execution.

A03/A04/A06/A07 require interviews or real-device work. A02's proposed 4-of-5 comprehension threshold and A05/A09's fresh-reviewer acceptance remain untested. Technical checks cannot establish these outcomes.

Suggested test: show five new participants the mobile hero briefly; ask what photos, which recipients and what exists today. Then ask them to remove an incorrect photo and unwanted recipient, review the selection and explain what confirming does. Record confusion and results. Compare retrieval across two dated meetings with the same friends before choosing group albums.

A11 reviewer outreach was not sent: this request authorizes landing-page implementation and push. A12 evidence is recorded here; the source spreadsheet remains unchanged.

### Browser evidence

Verified against the production build on localhost:3010 on 8 December 2026:

- Removed Dinner toast and Leo: review displayed “1 photo to Maya.”
- Confirm demo displayed “Demo complete. Nothing was sent.”
- Returned to selection and removed the remaining photo: Review selection disabled.
- At 375 × 812, inspected hero and preview screenshots; document scroll width and viewport width both 375px. CTA, concept label and controls fit.
- React review: interactivity is isolated in one client component; explicit button types, pressed states, labelled native recipient checkboxes, disabled empty selections and status messages are present. The rest of the page remains server-rendered.

These checks cover the landing-page demo only. They do not verify app sharing, real detection, signup storage or user comprehension.
