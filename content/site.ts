/**
 * Everything about the company in one place.
 * Edit text here; the whole site updates. Search for "TODO(client)" to find
 * anything that still needs confirming.
 */

export const site = {
  name: "Gokulum Homes",
  shortName: "Gokulum Homes",
  url: "https://gokulumhomes.com",
  founded: 1990,
  motto: ["Comfort", "Quality", "Luxury"],
  tagline: "Few homes. Each one finished to the last detail.",
  description:
    "Gokulum Homes is a family-run developer of luxury builder floors in DLF Phase I and Phase IV, Gurugram. Since 1990.",

  founders: {
    founder: "Amarjeet Yadav",
    current: "Agrim Yadav",
  },

  about: {
    heading: ["Two generations.", "A handful of homes,", "built to be lived in."], // TODO(client): brief says "three generations"; site facts support two (founder + son). Confirm.
    body: [
      "Gokulum Homes was founded in 1990 by Amarjeet Yadav. Today it is led by his son, Agrim Yadav.",
      "We work on only a few homes at a time, mostly in DLF Phase I and Phase IV, and we finish each one fully: the architecture, the interiors, the furnishing. The relationship does not end at the handover.",
    ],
  },

  statement: {
    lines: ["We build a handful of homes,", "and finish every one", "to the last detail."],
    stats: [
      { value: 1990, prefix: "Since ", suffix: "", label: "Family-run" },
      { value: 25, prefix: "", suffix: "+", label: "Homes delivered" },
      { value: null, text: "DLF Phase I & IV", label: "Gurugram" },
    ],
  },

  contact: {
    addressLines: ["8, Bodhi Marg", "DLF Phase I", "Gurugram, Haryana"],
    street: "8, Bodhi Marg, DLF Phase I",
    locality: "Gurugram",
    region: "Haryana",
    postalCode: "122002", // TODO(client): confirm PIN code
    country: "IN",
    email: "info@gokulumhomes.com",
    phoneDisplay: "+91 98995 69126",
    phoneE164: "+919899569126",
    whatsapp: "919899569126",
    hours: "Visits by appointment", // TODO(client): confirm office hours
    mapQuery: "8 Bodhi Marg, DLF Phase 1, Gurugram, Haryana",
    geo: { lat: 28.4743, lng: 77.0927 }, // TODO(client): approximate; confirm exact pin
  },

  social: [{ label: "Instagram", href: "https://www.instagram.com/gokulumhomes/" }],

  services: [
    {
      title: "Architecture",
      body: "Plans drawn around the plot, the light and the way the family lives.",
      image: "/media/latest/facade-day.jpg",
    },
    {
      title: "Interior design",
      body: "Stone, wood, fabric and light chosen together, room by room.",
      image: "/media/latest/living-room-01.jpg",
    },
    {
      title: "Visualisation",
      body: "Every room seen and settled before construction begins.",
      image: "/media/the-triplex-dlf-phase-i/cover.jpg",
    },
    {
      title: "Investment planning",
      body: "Clear advice on what to buy, when, and why it holds its value.",
      image: "/media/latest/sheers.jpg",
    },
    {
      title: "Real estate dealings",
      body: "Buying and selling handled with care, through every negotiation.",
      image: "/media/latest/bedroom-01.jpg",
    },
    {
      title: "Collaborations",
      body: "Working with landowners to build homes of lasting quality.",
      image: "/media/latest/courtyard-deck.jpg",
    },
  ],

  testimonials: [
    {
      quote:
        "Gokulum Homes has been helping me with my real estate needs for more than a year now, and I am really satisfied. They always communicate on time, and look out for the best of my interests through each negotiation.",
      name: "Mrs. Ahuja",
      place: "Vasant Kunj",
    },
    {
      quote:
        "It was a pleasure working with a knowledgeable and efficient team at Gokulum Homes. We really appreciate the attention paid to our concerns, from catering to interior design needs, planning finances, or building our perfect abode.",
      name: "Mohit Gogia",
      place: "DLF Magnolias, Gurugram",
    },
    {
      quote:
        "This is a thank-you note for the exceptional service we received from Gokulum Homes. Thanks for making the sale of our first home a success. We couldn't have done it so smoothly without their professional help.",
      name: "Dr. Akash Tyagi",
      place: "Punjabi Bagh",
    },
  ],

  upcoming: {
    heading: ["Next homes,", "by invitation."],
    body: "New homes are shown privately before they are announced. Leave your details and we will call you first.",
    image: {
      src: "/media/upcoming/next-home.jpg",
      alt: "Architectural visualisation of an upcoming home: a white-framed façade with planted terraces, curved balconies and a slatted timber gate, set among trees",
      caption: "Coming soon — architectural visualisation",
    },
  },
} as const;

export type Site = typeof site;

/** WhatsApp deep link with a prefilled message. */
export function whatsappHref(projectName?: string) {
  const text = projectName
    ? `Hello Gokulum Homes, I would like to know more about ${projectName}.`
    : "Hello Gokulum Homes, I would like to know more about your homes.";
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const telHref = `tel:${site.contact.phoneE164}`;
export const mailHref = `mailto:${site.contact.email}`;
