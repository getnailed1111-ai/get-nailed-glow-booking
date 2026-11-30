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

export const TIMES = ["9:30am","10:00am","10:30am","11:00am","11:30am","12:00pm","12:30pm","1:00pm","1:30pm","2:00pm","2:30pm","3:00pm","3:30pm","4:00pm","4:30pm","5:00pm","5:30pm","6:00pm"];
