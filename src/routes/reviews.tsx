import { createFileRoute, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { queryOptions, useMutation, useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState, type FormEvent } from "react";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { addReview, getReviews } from "@/lib/salon.functions";
import { reviewSchema } from "@/lib/schemas";
import { CURATED_REVIEWS, SALON } from "@/lib/site";
import { Stars } from "@/components/site/Stars";
import { Field, inputCls } from "@/components/site/Field";
import { cn } from "@/lib/utils";

const reviewsQuery = queryOptions({ queryKey: ["reviews"], queryFn: () => getReviews() });

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews · Get Nailed Beauty Spa" },
      { name: "description", content: "Read what clients say about Get Nailed Beauty Spa in Parker, CO, and share your own experience." },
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
      <button className="eyebrow mt-4 text-primary underline" onClick={() => { router.invalidate(); reset(); }}>Try again</button>
    </div>
  );
}

function ReviewsPage() {
  const { data: site } = useSuspenseQuery(reviewsQuery);
  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <p className="eyebrow text-center text-muted-foreground">Kind words</p>
      <h1 className="mt-4 text-center font-display text-5xl tracking-[0.06em] text-primary">Reviews</h1>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <a href={SALON.googleReviewUrl} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 border border-border bg-card p-8 transition-colors hover:border-primary">
          <span><span className="eyebrow text-muted-foreground">Google</span><span className="mt-2 block font-serif text-2xl">Read & write on Google</span></span>
          <span className="eyebrow text-primary group-hover:translate-x-1 transition-transform">→</span>
        </a>
        <a href={SALON.yelpUrl} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 border border-border bg-card p-8 transition-colors hover:border-primary">
          <span><span className="eyebrow text-muted-foreground">Yelp</span><span className="mt-2 block font-serif text-2xl">Read & write on Yelp</span></span>
          <span className="eyebrow text-primary group-hover:translate-x-1 transition-transform">→</span>
        </a>
      </div>

      <h2 className="eyebrow mt-20 border-b border-primary pb-3 text-primary">Featured from Google & Yelp</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {CURATED_REVIEWS.map((r) => (
          <figure key={r.author} className="bg-secondary p-8">
            <Stars value={r.rating} />
            <blockquote className="mt-4 font-serif text-lg italic">“{r.text}”</blockquote>
            <figcaption className="eyebrow mt-6 text-muted-foreground">{r.author} · {r.source === "google" ? "Google" : "Yelp"}</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-20 grid gap-14 md:grid-cols-[1fr_380px]">
        <section>
          <h2 className="eyebrow border-b border-primary pb-3 text-primary">From our guests</h2>
          {site.length === 0 ? (
            <p className="mt-8 font-serif text-xl italic text-muted-foreground">Be the first to share your experience.</p>
          ) : (
            <ul className="divide-y divide-border">
              {site.map((r) => (
                <li key={r.id} className="py-6">
                  <div className="flex items-center justify-between gap-4"><span className="font-serif text-xl">{r.name}</span><Stars value={r.rating} /></div>
                  <p className="mt-2 text-foreground/80">{r.comment}</p>
                  <p className="eyebrow mt-2 text-muted-foreground/70">{new Date(r.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</p>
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
    onSuccess: () => { setName(""); setComment(""); setRating(5); toast.success("Thank you for your review!"); qc.invalidateQueries({ queryKey: ["reviews"] }); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Something went wrong"),
  });
  function submit(e: FormEvent) {
    e.preventDefault();
    const r = reviewSchema.safeParse({ name, rating, comment });
    if (!r.success) { const errs: Record<string, string> = {}; for (const i of r.error.issues) errs[String(i.path[0])] ??= i.message; setErrors(errs); return; }
    setErrors({});
    m.mutate({ data: r.data });
  }
  return (
    <form onSubmit={submit} noValidate className="h-fit space-y-5 bg-deep p-8 text-primary-foreground">
      <h2 className="font-display text-2xl tracking-[0.05em]">Leave a review</h2>
      <div>
        <span className="eyebrow opacity-70">Your rating</span>
        <div className="mt-2 flex gap-1" role="radiogroup" aria-label="Rating">
          {[1, 2, 3, 4, 5].map((i) => (
            <button key={i} type="button" role="radio" aria-checked={rating === i} aria-label={`${i} stars`} onClick={() => setRating(i)} className="text-accent">
              <Star className={cn("h-7 w-7", i <= rating ? "fill-current" : "opacity-40")} />
            </button>
          ))}
        </div>
      </div>
      <Field label="Name" error={errors["name"]}><input className={cn(inputCls, "text-foreground")} value={name} onChange={(e) => setName(e.target.value)} /></Field>
      <Field label="Your experience" error={errors["comment"]}><textarea className={cn(inputCls, "text-foreground")} rows={4} value={comment} onChange={(e) => setComment(e.target.value)} /></Field>
      <button type="submit" disabled={m.isPending} className="eyebrow w-full bg-accent px-6 py-4 text-accent-foreground hover:bg-primary-foreground disabled:opacity-60">{m.isPending ? "Posting…" : "Post review"}</button>
    </form>
  );
}
