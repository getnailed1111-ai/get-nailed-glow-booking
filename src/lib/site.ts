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
      { name: "Classic Manicure", price: "$25", duration: "30 min" },
      { name: "Gel Manicure", price: "$40", duration: "45 min" },
      { name: "Signature Spa Manicure", price: "$45", duration: "50 min", note: "Scrub, mask & hot towel" },
      { name: "Dip Powder", price: "$50", duration: "60 min" },
      { name: "Acrylic Full Set", price: "from $55", duration: "75 min" },
    ],
  },
  {
    category: "Pedicures",
    items: [
      { name: "Cosmo Spa Pedicure", price: "$65", duration: "75 min", note: "Choice of Green Tea & Honey, Chamomile, Pearl or Onsen. Longer massage, hot towel wrap & hot stone massage" },
      { name: "Pamper Me Pedicure", price: "$60", duration: "60 min", note: "Organic aromatic scrub & mask, hot towel wrap, organic lotion and oil massage with hot stone" },
      { name: "Get Nailed Pedicure", price: "$55", duration: "50 min", note: "Organic aromatic scrub, hot towel wrap, organic lotion and oil massage" },
      { name: "Power Pedicure", price: "$50", duration: "45 min", note: "Aromatic scrub and lotion, oil massage with hot towel wrap" },
      { name: "Irresistible Pedicure", price: "$45", duration: "35 min", note: "Trim, shape, cuticle care, buff calluses, aromatic lotion, CND speed spray" },
    ],
  },
  {
    category: "Kids",
    items: [
      { name: "Kids Manicure", price: "$15", duration: "20 min", note: "Ages 10 & under" },
      { name: "Kids Pedicure", price: "$25", duration: "30 min" },
    ],
  },
  {
    category: "Extras",
    items: [
      { name: "Nail Art", price: "from $5", duration: "+15 min" },
      { name: "French Tip", price: "$8", duration: "+10 min" },
      { name: "Gel Removal", price: "$10", duration: "15 min" },
      { name: "Paraffin Wax", price: "$10", duration: "+10 min" },
    ],
  },
  {
    category: "Waxing",
    items: [
      { name: "Eyebrow", price: "$15", duration: "15 min" },
      { name: "Lip or Chin", price: "$10", duration: "10 min" },
      { name: "Full Face", price: "$45", duration: "30 min" },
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

