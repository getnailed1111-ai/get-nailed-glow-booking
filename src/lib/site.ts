export const SALON = {
  name: "Get Nailed Beauty Spa",
  city: "Parker, Colorado",
  address: "10417 S Parker Rd, Parker, CO 80134",
  phone: "(303) 594-0242",
  phoneHref: "tel:+13035940242",
  email: "gnbs@getnailedbeautyspa.com",
  hours: [
    { days: "Monday – Friday", time: "9:30am – 7pm" },
    { days: "Saturday", time: "9:30am – 6pm" },
    { days: "Sunday", time: "10am – 5pm" },
  ],
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Get+Nailed+Beauty+Spa+10417+S+Parker+Rd+Parker+CO",
  googleReviewUrl: "https://www.google.com/maps/search/?api=1&query=Get+Nailed+Beauty+Spa+Parker+CO",
  facebookUrl: "https://www.facebook.com/GETNAILEDllc",
  instagramUrl: "https://www.instagram.com/get_nailed_beauty_spa/",
  yelpUrl: "https://www.yelp.com/search?find_desc=Get+Nailed+Beauty+Spa&find_loc=Parker%2C+CO",
};

export type Service = { name: string; price: string; duration: string; note?: string };
export const PEDICURE_INCLUDES = "Every pedicure includes nail trim, file & shape, cuticle care and callus buffing.";

export const CURATED_REVIEWS: { author: string; rating: number; text: string; source: "google" | "yelp" }[] = [
  { author: "Ashley M.", rating: 5, text: "The Cosmo Spa pedicure with the pearl soak was pure heaven. Spotless salon and the sweetest staff.", source: "google" },
  { author: "Rachel T.", rating: 5, text: "My gel manicure lasted three weeks without a chip. Best nail salon in Parker, hands down.", source: "yelp" },
  { author: "Danielle K.", rating: 5, text: "Clean, calm and so relaxing. The hot stone massage on the Pamper Me pedicure is worth every penny.", source: "google" },
];

export const MENU: { category: string; items: Service[] }[] = [
  {
    category: "Manicures",
    items: [
      { name: "Irresistible Manicure", price: "$25", duration: "30 min", note: "Trim, file & shape, clean cuticle area, scrub, aromatic lotion, hot towel and polish" },
      { name: "Irresistible with Gel", price: "$45", duration: "45 min" },
      { name: "Dazzle Dry Manicure", price: "$40", duration: "45 min", note: "Fast-drying, non-toxic, cruelty-free polish" },
      { name: "Dip Manicure", price: "$60", duration: "60 min" },
      { name: "Dip Manicure with Tips", price: "$75", duration: "75 min" },
      { name: "Gel-X Extension", price: "$80", duration: "75 min" },
      { name: "Plexi Gel", price: "$65", duration: "60 min" },
      { name: "Plexi Gel Extension", price: "$90", duration: "75 min" },
      { name: "Hard Gel Extension", price: "$95", duration: "90 min" },
      { name: "Hard Gel Rebase", price: "$70", duration: "60 min" },
    ],
  },
  {
    category: "Pedicures",
    items: [
      { name: "Cosmo Spa Pedicure", price: "$75", duration: "75 min", note: "With steam. Choice of Green Tea & Honey (anti-aging, deep moisture), Pearl (brightening, smoothing), Chamomile (soothing, antibacterial) or Onsen (detox, softening)" },
      { name: "Pamper Me Pedicure", price: "$65", duration: "60 min", note: "With steam. Buff calluses, aromatic scrub, leg & foot mask, hot towel wrap, lotion and oil massage, hot stone massage with foot therapy lotion" },
      { name: "Get Nailed Pedicure", price: "$60", duration: "50 min", note: "With steam. Buff calluses, aromatic scrub, oil, hot towel wrap, hot stone massage and hot wrap with foot therapy lotion" },
      { name: "Power Pedicure", price: "$50", duration: "45 min", note: "With steam. Scrub, aromatic lotion and oil massage with hot stone and hot towel" },
      { name: "Irresistible Pedicure", price: "$45", duration: "35 min", note: "With steam. Trim, file & shape, clean cuticle area, scrub, aloe vera lotion massage and hot towel" },
      { name: "Volcano Spa Pedicure", price: "$95", duration: "75 min" },
      { name: "Jelly Spa Pedicure", price: "$80", duration: "60 min" },
      { name: "Footlogix Spa Pedicure", price: "$70", duration: "60 min" },
    ],
  },
  {
    category: "Combos",
    items: [
      { name: "Irresistible Combo", price: "$65", duration: "65 min", note: "Irresistible Manicure + Irresistible Pedicure" },
      { name: "Irresistible Combo with Gel Manicure", price: "$85", duration: "80 min" },
      { name: "Kids Manicure & Pedicure Combo", price: "$45", duration: "50 min", note: "Under 12" },
    ],
  },
  {
    category: "Kids",
    items: [
      { name: "Kids Manicure", price: "$15", duration: "20 min", note: "Under 12. Trim, file & shape, push back cuticles, lotion massage, polish, top coat and cuticle oil or speed spray" },
      { name: "Kids Pedicure", price: "$30", duration: "30 min", note: "Under 12. Trim, file & shape, push back cuticles, lotion massage, polish, top coat and cuticle oil or speed spray" },
    ],
  },
  {
    category: "Add-ons",
    items: [
      { name: "Gel Polish (Manicure or Pedicure)", price: "+$20", duration: "+15 min" },
      { name: "CND Vinylux", price: "+$10", duration: "+10 min" },
      { name: "OPI Infinite Shine", price: "+$5", duration: "+10 min" },
      { name: "Keratin Dip (Manicure or Pedicure)", price: "+$10 / $15", duration: "+15 min" },
      { name: "Nail Art", price: "+$5 – $10+", duration: "+15 min" },
    ],
  },
  {
    category: "Waxing",
    items: [
      { name: "Eyebrow Wax", price: "$20", duration: "15 min" },
      { name: "Lip Wax", price: "$10", duration: "10 min" },
      { name: "Chin Wax", price: "$20+", duration: "10 min" },
      { name: "Arm Wax", price: "$30+", duration: "30 min" },
      { name: "Leg Wax", price: "$40", duration: "45 min" },
    ],
  },
];

export const ALL_SERVICES = MENU.flatMap((c) => c.items.map((i) => i.name));

export const VISIT_FAQS = [
  { question: "Which Cosmo Spa ritual can I choose?", answer: "Choose Green Tea & Honey, Chamomile, Pearl or Onsen. Our Cosmo Spa Pedicure includes a longer massage, hot towel wrap and hot stone massage." },
  { question: "Can I bring a nail design I love?", answer: "Bring a photo of your inspiration and discuss the design with your technician. Call ahead for detailed art so we can discuss the time and price before your visit." },
  { question: "What if I already have gel polish?", answer: "Gel removal is available on our menu. Let us know you have existing polish when arranging your appointment so we can plan your treatment." },
  { question: "How can I change my appointment?", answer: `Call us at ${SALON.phone} to discuss a different day or time. For any cancellation questions, please speak with the salon directly.` },
  { question: "What if I have sensitive skin or allergies?", answer: "Tell your technician about sensitivities before your treatment. If you have concerns about a product or ingredient, call the salon before your visit." },
];

