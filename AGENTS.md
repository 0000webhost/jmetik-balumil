<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site styles live in `src/jmetik.css`, the stylesheet carried over from the source project, loaded after `src/styles.css` from `__root.tsx`. Why: the pages use its class names, not Tailwind utilities.
- Tailwind's preflight reset is not imported in `src/styles.css`. Why: `src/jmetik.css` relies on browser default margins and heading sizes; a shadcn component added later needs its own resets.
- Text nodes on public pages must match the Spanish keys in `src/components/site/LanguageSelector.tsx` exactly. Why: translation works by replacing whole text nodes in the DOM.
- Public reads go through `publicSupabase()` in `src/lib/store.server.ts` under row-level security; `supabaseAdmin` is only for server-side inserts into orders, contact_messages, newsletter_subscribers and for serving product photos. Why: those tables have no public policies.
- Admin access comes from `public.user_roles` via `has_role`; `claimAdminRole` grants it only to a verified email listed in `public.admin_allowlist`. Why: admins carried over from the source project re-verify their email instead of having passwords copied.
- The `product-images` bucket is private and photos are served by `/api/public/product-image/$`. Why: public buckets are blocked in this workspace.
- Mercado Pago and Resend are called over their REST APIs with `fetch`, not their Node SDKs. Why: server code runs on Workers.
- The Mercado Pago webhook at `/api/public/webhook/mercadopago` only acknowledges. Why: the source never implemented payment confirmation; verify the signature and fetch the payment before ever marking an order paid.
- The shopping bag is one `CartProvider` in `__root.tsx` (`src/components/site/CartContext.tsx`), opened from the header button and rendered by `CartPanel`. Why: the bag must be reachable from every page.
- Translations added after the migration live in `src/components/site/i18n/` as parallel arrays (`keys.ts` plus one file per language, same order) and load on demand. Why: keeps long texts out of the server bundle; `src/test/translations.test.ts` checks the lengths match.
- New visual rules go at the end of `src/jmetik.css` under the refinement block; photographs use arched frames. Why: the owner asked for a luxury editorial look.
