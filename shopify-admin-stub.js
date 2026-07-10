/**
 * Paste this into Shopify Admin > Settings > Customer events > Custom Pixel.
 * This is the only thing that should live there — the real tracking logic lives in
 * tracklution-pixel-code.js in this repo, and is loaded from jsDelivr's GitHub CDN below.
 *
 * See README.md for how deploys and rollback work.
 */
!function (t, l, r, o, k, s) {
  k = l.createElement(r);
  k.async = true;
  k.src = o;
  s = l.getElementsByTagName(r)[0];
  s.parentNode.insertBefore(k, s);
}(
  window,
  document,
  'script',
  'https://cdn.jsdelivr.net/gh/Maeving/tracklution-custom-pixel@main/tracklution-pixel-code.js'
);
