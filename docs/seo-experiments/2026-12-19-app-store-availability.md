# App Store availability factual correction

December 19, 2026.

App Store Connect shows IZEM 1.0.8 as Ready for Distribution since December 18, 2026. A live request to https://apps.apple.com/app/id6760679807 on December 19 returned HTTP 200 and redirected to the public listing **IZEM. Your AI Personal Trainer** ("Free · In-App Purchases", "Requires iOS 16.0 or later"). The website still said "The iOS App Store listing is not yet available", which is no longer true.

This change corrects that wording on the homepage (status labels, hero and closing actions, FAQ, metadata, structured descriptions and the no-JavaScript fallback), the product overview and the download chooser. The homepage now offers an App Store action beside the Google Play action, and both app identities list the App Store URL in `sameAs`. `installUrl` stays on Google Play.

The link checker no longer treats the App Store URL as a known 404. The October 22 pending-listing exception (`tools/store-link-policy.mjs`, its test and `config/store-download-release.json`) existed only to allow that URL on the chooser while the listing was missing, so it is retired.

A postbuild step (`tools/app-store-banner.mjs`) adds Apple's Smart App Banner meta tag to built pages, except legal, account, error, verification and draft pages. It adds no script.

This is a factual availability correction under AGENTS.md, outside the keyword-selection and new-page publication cycle. It adds no new URL or keyword target. No active experiment lock covers the affected files.
