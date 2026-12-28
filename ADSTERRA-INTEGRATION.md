# Adsterra integration — 160x300 banner

The supplied 160x300 iframe-format Adsterra snippet has been added to the `after-intro` placement on the homepage. The loader is stored locally at `ads/adsterra-160x300.js`, and `_headers` allows the supplied loader origin `https://bauval.org` for scripts and frames.

## Important verification

The provided snippet identifies `https://bauval.org` as the loader URL, but it does not reveal every destination that the loaded advertisement may use. If the browser console reports a Content Security Policy (CSP) violation for another frame, image, or connection origin, add only that exact verified origin to the corresponding CSP directive. Do not use broad wildcards or disable CSP.

After deployment, check the browser Network and Console panels and confirm the zone is active in the Adsterra dashboard. Ad visibility, approval, fill, and earnings are not guaranteed. Keep the site's privacy/cookie disclosures appropriate for the provider's actual behavior and visitor locations.

The banner is placed after the homepage introduction. Other reserved placements remain hidden and unchanged.
