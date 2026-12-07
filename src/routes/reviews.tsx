import { canonical } from "@/lib/seo";
import { createFileRoute, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, MessageSquare, Quote, Send, Star } from "lucide-react";
import { toast } from "sonner";
import { addReview, getReviews } from "@/lib/salon.functions";
import { reviewSchema } from "@/lib/schemas";
import { CURATED_REVIEWS, SALON } from "@/lib/site";
import { Stars } from "@/components/site/Stars";
import { Field, inputCls, focusFirstError } from "@/components/site/Field";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const reviewsQuery = queryOptions({ queryKey: ["reviews"], queryFn: () => getReviews() });

export const Route = createFileRoute("/reviews")({
  head: () => ({
    links: canonical("/reviews").links,
    meta: [
      ...canonical("/reviews").meta,
      { title: "Reviews · Get Nailed Beauty Spa in Parker, CO" },
      { name: "description", content: "Read what guests say about Get Nailed Beauty Spa, a luxury nail salon in Parker, CO, and share your own experience on Google or Yelp." },
      { property: "og:title", content: "Reviews · Get Nailed Beauty Spa" },
      { property: "og:description", content: "Client reviews from Google, Yelp and our guests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(reviewsQuery),
  component: ReviewsPage,
  errorComponent: ReviewsError,
  notFoundComponent: () => <p className="p-20 text-center">Not found</p>,
});

function ReviewsError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <div className="p-20 text-center">
      <p>Reviews couldn't load.</p>
      <Button variant="link" className="mt-4 min-h-11" onClick={() => { router.invalidate(); reset(); }}>Try again</Button>
    </div>
  );
}

function ReviewsPage() {
  const { data: site } = useSuspenseQuery(reviewsQuery);
  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:py-16">
      <header className="border-b border-border pb-10 sm:flex sm:items-end sm:justify-between sm:gap-8">
        <div><p className="eyebrow text-muted-foreground">Get Nailed Beauty Spa · Kind words</p><h1 className="mt-4 font-display text-5xl text-primary sm:text-6xl">From our guests.</h1><p className="mt-4 font-serif text-xl text-muted-foreground">Little moments. Beautiful experiences.</p></div>
        <Button asChild variant="outline" className="mt-6 h-12 rounded-sm px-6 sm:mt-0"><a href="#share-review"><MessageSquare />Share your experience</a></Button>
      </header>
      <div className="grid gap-4 py-8 sm:grid-cols-2 sm:py-10">
        {[{ name: "Google", url: SALON.googleReviewUrl }, { name: "Yelp", url: SALON.yelpUrl }].map((platform) => (
          <Button key={platform.name} asChild variant="outline" className="group h-auto min-h-24 justify-between whitespace-normal rounded-sm bg-card px-5 py-5 text-left font-normal sm:px-7">
            <a href={platform.url} target="_blank" rel="noreferrer"><span><span className="eyebrow text-muted-foreground">On {platform.name}</span><span className="mt-1 block font-serif text-2xl text-primary">Read & write a review</span></span><ArrowUpRight className="transition-transform motion-safe:group-hover:-translate-y-0.5" /></a>
          </Button>
        ))}
      </div>
      <section aria-labelledby="featured-reviews">
        <h2 id="featured-reviews" className="mb-5 font-serif text-2xl text-primary">Featured experiences</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {CURATED_REVIEWS.map((r) => (
            <figure key={r.author} className="flex flex-col rounded-sm border border-border bg-card p-6 sm:p-7">
              <div className="flex items-center justify-between"><Stars value={r.rating} /><Quote className="h-7 w-7 text-primary/20" /></div>
              <blockquote className="my-6 flex-1 font-serif text-xl leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="flex items-center gap-3 border-t border-border pt-4"><span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary font-serif text-lg text-primary">{r.author.charAt(0)}</span><span><span className="block text-sm font-medium">{r.author}</span><span className="text-xs text-muted-foreground">{r.source === "google" ? "Google" : "Yelp"}</span></span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <div className="mt-12 grid items-start gap-10 border-t border-border pt-10 sm:mt-16 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
        <section>
          <p className="eyebrow text-muted-foreground">The guest book</p>
          <h2 className="mt-3 font-serif text-3xl text-primary">Your stories, shared.</h2>
          {site.length === 0 ? (
            <div className="mt-7 border-y border-border py-9"><MessageSquare className="h-6 w-6 text-primary/50" /><p className="mt-4 font-serif text-xl text-primary">Your experience belongs here.</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">Be the first to share a little about your visit.</p></div>
          ) : (
            <ul className="mt-5 divide-y divide-border">
              {site.map((r) => (
                <li key={r.id} className="py-6">
                  <div className="flex flex-wrap items-center justify-between gap-3"><span className="font-serif text-xl">{r.name}</span><Stars value={r.rating} /></div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">{r.comment}</p>
                  <p className="mt-3 text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
        <ReviewForm />
      </div>
    </div>
  );
}

function ReviewForm() {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const save = useServerFn(addReview);
  const m = useMutation({
    mutationFn: save,
    onSuccess: () => {
      window.__lovableEvents?.track?.("project.review_submitted", { rating });
      setName("");
      setComment("");
      setRating(5);
      toast.success("Thank you for your review!");
      qc.invalidateQueries({ queryKey: ["reviews"] });
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Something went wrong"),
  });
  function submit(e: FormEvent) {
    e.preventDefault();
    const r = reviewSchema.safeParse({ name, rating, comment });
    if (!r.success) { const errs: Record<string, string> = {}; for (const i of r.error.issues) errs[String(i.path[0])] ??= i.message; setErrors(errs); focusFirstError(e.currentTarget as HTMLFormElement); return; }
    setErrors({});
    m.mutate({ data: r.data });
  }
  return (
    <form onSubmit={submit} noValidate id="share-review" className="h-fit scroll-mt-36 space-y-5 rounded-sm border border-border bg-secondary/50 p-5 sm:p-7">
      <div><p className="eyebrow text-muted-foreground">A note from you</p><h2 className="mt-3 font-serif text-3xl text-primary">Leave a review</h2></div>
      <div>
        <span className="text-sm text-muted-foreground">Your rating</span>
        <div className="mt-2 flex gap-1" role="group" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((i) => (
            <Button variant="ghost" key={i} type="button" aria-pressed={rating === i} aria-label={`${i} star${i > 1 ? "s" : ""}`} onClick={() => setRating(i)} className="h-11 w-11 rounded-sm p-2 text-primary hover:bg-accent/30">
              <Star className={cn("!h-6 !w-6", i <= rating ? "fill-current" : "opacity-40")} />
            </Button>
          ))}
        </div>
      </div>
      <Field label="Name" error={errors["name"]}><input className={cn(inputCls, "rounded-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring/40")} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></Field>
      <Field label="Your experience" error={errors["comment"]}><textarea className={cn(inputCls, "rounded-sm text-foreground focus-visible:ring-2 focus-visible:ring-ring/40")} rows={4} value={comment} onChange={(e) => setComment(e.target.value)} /></Field>
      <Button type="submit" disabled={m.isPending} className="h-12 w-full rounded-sm px-6">{m.isPending ? "Posting…" : "Post review"}<Send /></Button>
    </form>
  );
}
