import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getSiteContent } from "@/lib/salon.functions";

// Loaded by the root route, so every page can read it without a loading state.
export const siteContentQuery = queryOptions({ queryKey: ["site-content"], queryFn: () => getSiteContent(), staleTime: 60_000 });

export const useSiteContent = () => useSuspenseQuery(siteContentQuery).data;
