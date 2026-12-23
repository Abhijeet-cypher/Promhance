# Google AdSense setup

Ads show to signed-out visitors and Free users. Pro, Power, gifted supporters and
admins never see them, and the ad script is never loaded for them.

Everything is off until the variables below are set. They are public ids, read at
**build time**: add them in Cloudflare under **Settings → Build → Build variables**,
then start a new build. (Vercel, if still used: Settings → Environment Variables.)

| Variable | Value | When |
|---|---|---|
| `NEXT_PUBLIC_ADSENSE_CLIENT` | `ca-pub-…` | Before asking for review |
| `NEXT_PUBLIC_ADSENSE_SLOT_BLOG_MIDDLE` | ad unit id (digits) | After approval |
| `NEXT_PUBLIC_ADSENSE_SLOT_BLOG_END` | ad unit id | After approval |
| `NEXT_PUBLIC_ADSENSE_SLOT_VIRAL_PROMPTS` | ad unit id | After approval |
| `NEXT_PUBLIC_ADS_ENABLED` | `true` | Last: turns ads on |

A placement without an ad unit id stays empty, so placements can go live one by one.

## 1. Get the site approved

1. Set `NEXT_PUBLIC_ADSENSE_CLIENT` and deploy. This adds the ownership meta tag to
   every page and fills in `/ads.txt`. No ads and no ad script yet.
2. Check that https://www.promhance.com/ads.txt shows your `pub-…` id.
3. AdSense → **Sites** → **New site** → `promhance.com`, verify with the meta tag or
   ads.txt, then request a review.

## 2. Before turning ads on

- **Privacy & messaging**: publish the European regulations message. Google requires a
  certified consent message for personalized ads in the EEA, UK and Switzerland. Add the
  US states message too.
- **Auto ads: keep them off** for this site. They would place ads inside the tool and on
  pages we deliberately keep ad-free.

## 3. Turn ads on

1. AdSense → **Ads** → **By ad unit** → create three **Display** units (blog middle,
   blog end, viral prompts) and copy each `data-ad-slot` number.
2. Set the three slot variables and `NEXT_PUBLIC_ADS_ENABLED=true`, then deploy.
   `/pricing` now also lists "No ads" under Pro.

To turn ads off, remove `NEXT_PUBLIC_ADS_ENABLED` and deploy.

Never click ads on your own site. Admin accounts do not see them; use a signed-out
window to check the layout. Outside production, slots request test ads.

## Where ads may go

`AdSlot` (`components/ads/AdSlot.tsx`) is the only way to add one; placements are listed
in `lib/ads.ts`. Keep ads away from buttons and out of the enhancer, PromAI, login,
checkout, pricing, profile, admin and legal pages.
