# Tracklution Custom Pixel

Source of truth for the Tracklution tracking script running as a Shopify Custom Pixel
(Settings > Customer events > Custom Pixel, on the Maeving store).

This replaces editing the script directly inside Shopify admin. Shopify admin now holds
only a tiny loader stub (see below) that fetches the real script from this repo on every
page load, via jsDelivr's GitHub CDN. Editing, history, and rollback all happen here, in git.

## How deploys work

Every push to `main` is live within seconds:

1. Edit `tracklution-pixel-code.js` locally, commit, push to `main`.
2. A GitHub Action (`.github/workflows/purge-jsdelivr.yml`) purges jsDelivr's cache for
   this file on every push to `main`.
3. Shopify's Custom Pixel stub loads `tracklution-pixel-code.js` from
   `https://cdn.jsdelivr.net/gh/Maeving/tracklution-custom-pixel@main/tracklution-pixel-code.js`
   on every storefront page load — so the new version is live as soon as the purge completes.

No manual Shopify admin edit is needed for a normal change. `git log -- tracklution-pixel-code.js`
is the changelog.

**Trade-off**: because this auto-deploys on push to `main`, a bad commit goes live immediately.
If a manual promotion gate is ever wanted instead, pin the Shopify stub to a tag or commit SHA
(`@v1` / `@<sha>`) rather than `@main`, and bump that one line in Shopify admin per release.

## One-time setup: installing the stub in Shopify admin

Paste the contents of `shopify-admin-stub.js` into Settings > Customer events > Add custom pixel,
replacing whatever is there. This only needs to be done once (or again if you ever change the
pinning strategy above).

## Rollback

If a bad version goes live:

```sh
git revert <bad-commit-sha>
git push
```

The Action purges the cache automatically and the previous version is live again within seconds.
No Shopify admin edit needed.

## Background

This replaces a previous effort (`tracking/tracklution-pixel-app`) that rebuilt this as a full
Shopify CLI app — a Web Pixel extension plus an admin UI for configuring products/pages/lead-forms.
That's shelved: it's overkill for a single hardcoded script on one store, and the Web Pixel
extension sandbox has no `document` access, so it can't load Tracklution's vendor SDK and has to
POST to a webhook directly instead — weakening session-matching on early-funnel events. This setup
keeps the script running exactly as it does today (full `document`/vendor-SDK access), and only
fixes the editing environment and the missing changelog.
