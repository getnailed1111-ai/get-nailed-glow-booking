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
- Salon contact, FAQs and featured reviews live in src/lib/site.ts. Menu, prices and opening hours are owner-edited in /admin (Menu & hours tab) and stored in the `site_content` table (row key `main`); site.ts MENU and slots.ts DEFAULT_HOURS are the fallback until the first save. Read them with useSiteContent(), never MENU directly.
- Bookings/reviews are written via server functions (src/lib/salon.functions.ts) using the publishable client + narrow anon RLS; bookings are insert-only from the web; reviews and booked_times use the server-only admin client.
- Google/Yelp reviews are curated in site.ts plus outbound links, not live API feeds (owner's choice).
- Brand: 9-nail star mark (src/components/site/Logo.tsx), teal tokens in styles.css; no hard-coded colors.
- Only the owner signs in (/auth → /_authenticated/admin); no client accounts. Admin role is granted only by a manual database change; sign-up never grants it. Slot counts and review inserts go through the server-only admin client. Clients are derived from bookings grouped by phone; "Visited" = status completed.
- Booking slots come from src/lib/slots.ts (opening hours, SLOT_CAPACITY per time); server re-checks capacity on insert.
- /book accepts ?service=<exact menu name> to preselect a service.
- Imported social photos use CDN asset pointers and link to their source posts; this keeps media stable without a live social-feed dependency.
- Visitor information renders in VisitGuide using salon details and FAQs from site.ts; unconfirmed policies are referred to the salon rather than invented.
