# Good Ones

Prelaunch landing page and email waitlist, built with the Next.js App Router and TypeScript.

## Production

Push changes to `main` to deploy to [good-ones.vercel.app](https://good-ones.vercel.app). Check the build and production alias in the [Good Ones Vercel project](https://vercel.com/my-team-999e/good-ones/deployments). Production signups are stored in the private `good-ones-waitlist` Blob store.

## Local setup

Run `npm ci` and `npm run dev`. For real test signups, connect a **separate private Vercel Blob store** and set `BLOB_READ_WRITE_TOKEN` in `.env.local`. On Vercel, the production project uses its connected private store. Configure a Vercel Firewall rate limit for POST /api/waitlist, keyed by client IP. The route also uses a honeypot, bounded JSON input, and a same-origin browser submission check.

The waitlist stores one private text object per normalized email. The object name is the SHA-256 hash of that email. Concurrent or repeated submissions use the same object name and return the same success response. The form uses the email only for the launch notification.

## Retrieve the waitlist

With access to the production store, copy its **read/write token** from the store settings into a local, Git-ignored `.env.waitlist` as `BLOB_READ_WRITE_TOKEN`. Keep this file and the resulting list private. On Node 22 or later:

```sh
(umask 077 && node --env-file=.env.waitlist scripts/waitlist.mjs export > waitlist.csv)
node --env-file=.env.waitlist scripts/waitlist.mjs check email@example.com
node --env-file=.env.waitlist scripts/waitlist.mjs delete email@example.com
```

You can also browse the objects under `signups/` in the Vercel Storage dashboard.

## Image credits

The following illustrative photos are by Askar Abayev on Pexels, under the [Pexels License](https://www.pexels.com/license/), which permits commercial web use and editing without attribution. The images were resized and encoded as WebP.

- [Backyard dinner](https://www.pexels.com/photo/a-group-of-people-having-dinner-at-the-backyard-5638815/)
- [Friends toasting](https://www.pexels.com/photo/laughing-family-toasting-at-dinner-in-garden-5638812/)
- [Pouring wine](https://www.pexels.com/photo/crop-person-pouring-wine-in-glass-on-family-dinner-5638746/)
- [Friends chatting](https://www.pexels.com/photo/friends-gathering-at-dinner-in-night-garden-and-chatting-5638834/)

The typefaces are Bricolage Grotesque and DM Sans. Their OFL notices are in `public/fonts/`. Interaction details follow [Emil Kowalski’s design engineering skill](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng).

## Instagram and TikTok campaign tracking

The links /from/ig, /from/ig-story-a, /from/ig-story-final, and /from/tt
serve the landing page with the homepage as the canonical URL. Enable Vercel
Web Analytics for the project before deployment. Verify landing visits by path
in Web Analytics and use one visit metric across the campaign.

The first successful signup determines the source. Tagged signups use a private
JSON record at the same email-hash path as earlier text records. The email
export supports both formats. To report only new signups in the campaign window,
run this with private store access:

```sh
node scripts/waitlist.mjs report 2026-11-17T20:00:00+02:00 2026-12-01T20:00:00+02:00
```

The start is inclusive and the end is exclusive. For the one-week fallback,
use November 24 through December 8 at the same local times. Enter only the
aggregate counts in the campaign tracker.
