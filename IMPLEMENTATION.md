# Storefront implementation

This bilingual storefront serves a catalog of 12 sample items. It does not take orders or payments.

- Next.js app router: the root is prerendered with a one-hour revalidation period. The catalog API uses validated, bounded paging and filters.
- Tailwind and CSS style Arabic RTL and English LTR. Redux Toolkit stores the bag and language on the current device. TanStack Query handles incremental loading, with a keyboard-accessible button fallback.
- Service worker caches the storefront, app assets, and up to 32 catalog responses. When offline, uncached searches and filters use the same validated catalog data bundled with this version. Prices and inventory are sample data only. No writes are queued offline. The web manifest describes a standalone install; install UI depends on browser support.
- The Stripe test adapter accepts only a server-generated price from the catalog, a Stripe test secret, and an exact HTTPS origin. It is disabled by default. There is no live checkout or paid order fulfillment.
- The optional Web Push adapter is disabled by default and does not store subscriptions on the server. It sends a single opt-in confirmation to the browser when configured. Cross-device delivery and scheduled alerts are not verified.

Run `npm ci`, `npm test`, and `npm run build`. The Docker workflow builds the production image and checks `/health` and the web manifest.
