import { Clock3, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { SALON, VISIT_FAQS } from "@/lib/site";
import { useSiteContent } from "@/hooks/use-site-content";
import { hoursLines } from "@/lib/content";
import { Reveal } from "./Reveal";

export function VisitGuide() {
  const { hours } = useSiteContent();
  return (
    <>
      <section className="border-b border-border bg-background py-16 md:py-24" aria-labelledby="questions-heading">
        <Reveal className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <div>
            <p className="eyebrow text-muted-foreground">A little peace of mind</p>
            <h2 id="questions-heading" className="mt-4 font-display text-4xl text-primary md:text-5xl">Before your visit</h2>
            <p className="mt-6 max-w-sm font-serif text-xl text-muted-foreground">Your inspiration, your ritual, your moment.</p>
            <Button asChild variant="link" className="mt-6 h-auto min-h-11 px-0 text-primary">
              <a href={SALON.phoneHref}><Phone />Ask the salon</a>
            </Button>
          </div>
          <Accordion type="single" collapsible className="border-t border-border">
            {VISIT_FAQS.map((faq, i) => (
              <AccordionItem key={faq.question} value={`question-${i}`}>
                <AccordionTrigger className="gap-5 py-6 font-serif text-xl text-primary hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="max-w-xl pr-8 pb-6 text-base leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      <section className="bg-secondary py-16 md:py-24" aria-labelledby="visit-heading">
        <Reveal className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-muted-foreground">Parker, Colorado</p>
          <h2 id="visit-heading" className="mt-4 font-display text-4xl text-primary md:text-5xl">Find your way to us</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            <div className="border-t border-primary/20 pt-6">
              <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl text-primary">Visit the spa</h3>
              <p className="mt-3 max-w-xs leading-relaxed text-muted-foreground">{SALON.address}</p>
              <Button asChild className="mt-6 min-h-11 rounded-none">
                <a href={SALON.mapsUrl} target="_blank" rel="noreferrer">Get directions<ArrowUpRight /></a>
              </Button>
            </div>
            <div className="border-t border-primary/20 pt-6">
              <Clock3 className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl text-primary">Opening hours</h3>
              <dl className="mt-3 space-y-3 text-sm">
                {hoursLines(hours).map((h) => (
                  <div key={h.days} className="flex flex-wrap justify-between gap-x-4 gap-y-1"><dt className="text-muted-foreground">{h.days}</dt><dd className="text-foreground">{h.time}</dd></div>
                ))}
              </dl>
            </div>
            <div className="border-t border-primary/20 pt-6">
              <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 font-serif text-2xl text-primary">Let's talk nails</h3>
              <a href={SALON.phoneHref} className="mt-3 inline-flex min-h-11 items-center font-serif text-2xl text-primary underline-offset-4 hover:underline">{SALON.phone}</a>
              <Button asChild variant="link" className="mt-3 h-auto min-h-11 max-w-full justify-start px-0">
                <a href={`mailto:${SALON.email}`}><Mail /><span className="min-w-0 break-all whitespace-normal text-left">{SALON.email}</span></a>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}