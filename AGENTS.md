<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep page-specific SEO metadata on leaf routes only; share images use 1200×630 public renditions of the displayed photo or logo so crawlers receive lightweight absolute URLs.
- Serve the existing font files and font-face definitions from public/fonts through the root stylesheet link to preserve typography without third-party font requests.
- Google review badges only read the shared database cache; a secret-authenticated daily callback refreshes it after an atomic database claim that reserves 24 hours even on failure, preventing visitor-driven or cross-worker duplicate Google requests.
- Use the shared GoogleReviewsConsent boundary for review displays; mount their contents only after explicit Cookiebot marketing consent and resynchronize on consent readiness, acceptance and withdrawal.
- The long-distance leaf route reuses the unchanged booking component and isolated copies of the existing homepage footer and testimonials, so its content does not alter the homepage beyond its service-card destination.
- The disposal leaf page uses route-local direct contact instead of the shared booking form; keep booking and email modules unchanged for other pages.
- The event leaf page uses route-local direct contacts matching the disposal page and the existing isolated reviews/footer; preserve a reservation anchor for footer links and leave shared booking/email modules unchanged.
- Serve the comfort gallery photos from public/ with root-relative JPG paths because the external custom-domain hosting does not serve Lovable asset proxy paths.
- All ride pricing goes through computePrice in src/lib/estimate.server.ts, with rates and thresholds as exported constants, so every display, email and PDF shows the same price.
