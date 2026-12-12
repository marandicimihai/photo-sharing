# Flashbacks

Prelaunch landing page with a TestFlight beta invitation, built with the Next.js App Router and TypeScript.

## Production

Push changes to `main` to deploy to [good-ones.vercel.app](https://good-ones.vercel.app). Check the build and production alias in the [Vercel project](https://vercel.com/my-team-999e/good-ones/deployments).

## Local setup

Run `npm ci` and `npm run dev`. Run `npm run build` to verify the production build.

The site links directly to the Flashbacks beta on TestFlight. Email signup collection and the waitlist API have been removed. Existing remote signup records are untouched.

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
