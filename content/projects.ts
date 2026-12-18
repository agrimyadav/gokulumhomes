/**
 * THE HOMES
 * ---------
 * Every home on the site comes from this list, in this order.
 *
 * To add a new home:
 *   1. Put its photos in /public/media/<slug>/ (or run `npm run media`).
 *   2. Copy one entry below, paste it where you want it in the list, and
 *      change the words. The page /homes/<slug> is created automatically.
 *
 * Anything marked TODO(client) still needs the client's confirmation.
 * In the facts, write ON_REQUEST for anything you don't want to publish yet.
 */

export const ON_REQUEST = "On request"; // TODO(client): every use of this is an unconfirmed fact

export type Photo = {
  src: string;
  /** Describe the room for people using screen readers. */
  alt: string;
  caption?: string;
};

export type Project = {
  slug: string;
  name: string;
  /** True while the name is a working title the client hasn't approved. */
  placeholderName?: boolean;
  /** Marks the newest home: shown first, with a small "Latest" label. */
  latest?: boolean;
  /** Short location label, e.g. "DLF Phase I". */
  area: string;
  city: string;
  type: string;
  /** One sentence used on cards and in search results. */
  summary: string;
  /** One paragraph for the top of the home's own page. */
  intro: string;
  facts: {
    type: string;
    location: string;
    configuration: string;
    size: string;
    status: string;
  };
  /** Two or three, shown on the home page. */
  highlights: string[];
  features: string[];
  cover: Photo;
  /**
   * Optional silent video for the hero. Give the path without extension;
   * the site expects <src>.mp4, <src>.webm and a poster image.
   */
  video?: { src: string; poster: string };
  gallery: Photo[];
  /** Set when the pictures are architectural renders, not photographs. */
  renders?: boolean;
};

const BF = "Luxury builder floor";

export const projects: Project[] = [
  {
    slug: "gokulum-luxera",
    name: "Gokulum Luxera",
    latest: true,
    area: "DLF Phase IV",
    city: "Gurugram",
    type: BF,
    summary: "Our newest home in DLF Phase IV, finished down to the furniture.",
    intro:
      "Warm ivory walls, greige stone and amber light along every ceiling. Luxera is our newest home in DLF Phase IV: designed, built and furnished by us, with a courtyard deck and planted balconies to bring the garden in.",
    facts: {
      type: BF,
      location: "DLF Phase IV, Gurugram",
      configuration: ON_REQUEST, // TODO(client): floors / bedrooms
      size: ON_REQUEST, // TODO(client): built-up area
      status: ON_REQUEST, // TODO(client): available / sold / completed
    },
    highlights: ["Fully furnished", "Courtyard deck", "Cove-lit interiors"],
    features: [
      "Fully furnished by Gokulum Homes",
      "Living room with amber cove lighting",
      "Master bedroom with fabric-panelled wall",
      "Floor-to-ceiling sheer curtains",
      "Marble floors throughout",
      "Freestanding bath",
      "Courtyard deck with planting",
      "Planted balconies",
    ], // TODO(client): confirm and add (lift, parking, rooftop, etc.)
    cover: {
      src: "/media/latest/living-room-01.jpg",
      alt: "Long living room with an amber cove ceiling, curved sofas, a black lacquer coffee table and slate-blue armchairs",
    },
    // Swap this for the client's caption-free reel when it arrives.
    video: { src: "/media/latest/walkthrough", poster: "/media/latest/facade-day.jpg" },
    gallery: [
      { src: "/media/latest/living-room-01.jpg", alt: "Living room with an amber cove ceiling, curved sofas and slate-blue armchairs", caption: "Living room" },
      { src: "/media/latest/bedroom-01.jpg", alt: "Master bedroom with a fabric-panelled wall, bedside lamps and sheer curtains over a marble floor", caption: "Master bedroom" },
      { src: "/media/latest/facade-day.jpg", alt: "Front façade by day: curved white balconies, planting and a slatted black gate", caption: "The front" },
      { src: "/media/latest/bedroom-02.jpg", alt: "Master bedroom seen from the window, with a panelled wall and patterned rug", caption: "Master bedroom" },
      { src: "/media/latest/bath.jpg", alt: "Freestanding white bath against large grey stone tiles", caption: "Bath" },
      { src: "/media/latest/courtyard-deck.jpg", alt: "Timber courtyard deck lined with tropical planting", caption: "Courtyard deck" },
      { src: "/media/latest/sheers.jpg", alt: "Floor-to-ceiling sheer curtains along a marble-floored room with a dark armchair", caption: "Sheers" },
      { src: "/media/latest/balcony.jpg", alt: "Balcony with a curved railing and a sculpted tree in a dark pot", caption: "Balcony" },
      { src: "/media/latest/facade-dusk.jpg", alt: "The façade at dusk, balconies lit and planted", caption: "At dusk" },
      { src: "/media/latest/bedroom-walk.jpg", alt: "Bedroom suite beyond sheer curtains, with a cove-lit ceiling and dark armchairs", caption: "Bedroom suite" },
    ],
  },
  {
    slug: "park-residence-dlf-phase-iv",
    name: "The Park Residence",
    placeholderName: true, // TODO(client): working title
    area: "DLF Phase IV",
    city: "Gurugram",
    type: BF,
    summary: "A park-facing home in a quiet, secure part of DLF Phase IV.",
    intro:
      "Set across from a park in a quiet, secure pocket of DLF Phase IV. Modern architecture, walnut and stone inside, and wide glass that lets the green outside into every room.",
    facts: { type: BF, location: "DLF Phase IV, Gurugram", configuration: ON_REQUEST, size: ON_REQUEST, status: ON_REQUEST },
    highlights: ["Park-facing", "High-end interiors", "Furnished"],
    features: ["Faces a park", "Secure location", "Modern architecture", "High-end interiors", "Furnished"],
    cover: { src: "/media/park-residence-dlf-phase-iv/cover.jpg", alt: "Staircase with timber treads beside a sculptural walnut partition" },
    gallery: [
      { src: "/media/park-residence-dlf-phase-iv/gallery-01.jpg", alt: "Hall with a timber ceiling, glass balustrade and abstract artwork" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-02.jpg", alt: "Pale living room with a full-height glass door to a planted courtyard" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-03.jpg", alt: "Floor-to-ceiling glazing opening onto a balcony, with trees beyond" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-04.jpg", alt: "Walnut-panelled room with an abstract painting" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-05.jpg", alt: "Walnut-panelled wall with a framed artwork under a round ceiling light" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-06.jpg", alt: "Landing with a woven timber wall and glass railing" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-07.jpg", alt: "Dark stone bathroom with a lit vanity mirror" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-08.jpg", alt: "Kitchen with grey cabinetry and a steel refrigerator" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-09.jpg", alt: "Glazed wall under a timber ceiling, lit in the evening" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-10.jpg", alt: "Terrace walkway under a timber soffit, lit at night" },
      { src: "/media/park-residence-dlf-phase-iv/gallery-11.jpg", alt: "Hallway with walnut panelling and artwork" },
    ],
  },
  {
    slug: "classic-residence-dlf-phase-i",
    name: "The Classic Residence",
    placeholderName: true, // TODO(client): working title
    area: "DLF Phase I",
    city: "Gurugram",
    type: BF,
    summary: "Spacious floors with a private elevator in one of DLF Phase I's most sought-after streets.",
    intro:
      "In one of the most sought-after neighbourhoods of DLF Phase I. Spacious layouts, modern interiors, a private elevator and ample parking: a home made for everyday ease.",
    facts: { type: BF, location: "DLF Phase I, Gurugram", configuration: ON_REQUEST, size: ON_REQUEST, status: ON_REQUEST },
    highlights: ["Private elevator", "Spacious layouts", "Ample parking"],
    features: ["Sought-after neighbourhood", "Spacious layouts", "Modern interiors", "Private elevator", "Ample parking"],
    cover: { src: "/media/classic-residence-dlf-phase-i/cover.jpg", alt: "Façade of a four-storey builder floor with dark stone cladding and deep balconies" },
    gallery: [
      { src: "/media/classic-residence-dlf-phase-i/gallery-01.jpg", alt: "Long balcony beside floor-to-ceiling glass, with trees beyond" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-02.jpg", alt: "Living room with a polished marble floor and warm panelled walls" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-03.jpg", alt: "Large room with a sculptural ceiling light and sheer curtains" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-04.jpg", alt: "Balcony with a timber soffit and wrought-iron railing overlooking trees" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-05.jpg", alt: "Bedroom with a lit cove ceiling and fabric-panelled wall" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-06.jpg", alt: "Bedroom with a dark wood feature wall and sheer curtains" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-07.jpg", alt: "Kitchen with grey cabinetry under a cove-lit ceiling" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-08.jpg", alt: "Kitchen counter in dark stone with integrated appliances" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-09.jpg", alt: "Bathroom with a stone vanity and glass shower" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-10.jpg", alt: "Bathroom with a round mirror and walnut vanity" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-11.jpg", alt: "Walk-in wardrobe in grey lacquer with a full-length mirror" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-12.jpg", alt: "Glass-fronted walk-in closet" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-13.jpg", alt: "Dark stone bathroom with a wall-hung vanity" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-14.jpg", alt: "Bright room with a marble floor and pale walls" },
      { src: "/media/classic-residence-dlf-phase-i/gallery-15.jpg", alt: "Room with a marble floor and a window onto trees" },
    ],
  },
  {
    slug: "terrace-residence-dlf-phase-i",
    name: "The Terrace Residence",
    placeholderName: true, // TODO(client): working title
    area: "DLF Phase I",
    city: "Gurugram",
    type: BF,
    summary: "Newly built and fully furnished, with a rooftop bar and terrace garden.",
    intro:
      "Newly built and fully furnished. Large interiors, furnished bedrooms with walk-in closets, and at the top of the house, a rooftop bar beside a terrace garden.",
    facts: { type: BF, location: "DLF Phase I, Gurugram", configuration: ON_REQUEST, size: ON_REQUEST, status: ON_REQUEST },
    highlights: ["Rooftop bar", "Terrace garden", "Fully furnished"],
    features: ["Newly built", "Fully furnished", "Large indoor spaces", "Furnished bedrooms", "Bath spaces", "Walk-in closets", "Rooftop bar", "Terrace garden"],
    cover: { src: "/media/terrace-residence-dlf-phase-i/cover.jpg", alt: "Façade in timber and stone with glass balconies and planting" },
    gallery: [
      { src: "/media/terrace-residence-dlf-phase-i/gallery-01.jpg", alt: "Front of the home, with terraces on every floor" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-02.jpg", alt: "Living room with a marble floor, pendant light and garden view" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-03.jpg", alt: "Living room with dark timber panelling and a pendant light" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-04.jpg", alt: "Living and dining space with a marble inlay floor and garden windows" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-05.jpg", alt: "Room framed in dark timber, garden beyond" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-06.jpg", alt: "Corridor with a backlit onyx wall and timber ceiling" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-07.jpg", alt: "Kitchen with charcoal cabinetry and white stone counters" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-08.jpg", alt: "Galley kitchen with a five-burner hob and tall oven units" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-09.jpg", alt: "Bedroom with warm cove lighting and timber wardrobes" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-10.jpg", alt: "Room with a slatted ceiling and wide garden windows" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-11.jpg", alt: "Room with a slatted ceiling and French windows" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-12.jpg", alt: "Room with a glass-and-steel partition and a pendant light" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-13.jpg", alt: "Powder room in deep red marble with a stone basin" },
      { src: "/media/terrace-residence-dlf-phase-i/gallery-14.jpg", alt: "Corridor in grey glass with a marble floor" },
    ],
  },
  {
    // TODO(client): the old site describes this home almost exactly like the
    // Terrace Residence. Confirm what sets it apart (block, floors, year).
    slug: "garden-residence-dlf-phase-i",
    name: "The Garden Residence",
    placeholderName: true, // TODO(client): working title
    area: "DLF Phase I",
    city: "Gurugram",
    type: BF,
    summary: "A serene, secure home in the heart of Gurugram, with a terrace garden.",
    intro:
      "Serene, secure and central, in the heart of Gurugram. Large indoor spaces, furnished bedrooms with walk-in closets, a rooftop bar and a terrace garden.",
    facts: { type: BF, location: "DLF Phase I, Gurugram", configuration: ON_REQUEST, size: ON_REQUEST, status: ON_REQUEST },
    highlights: ["Terrace garden", "Rooftop bar", "Walk-in closets"],
    features: ["Serene, secure location", "Large indoor spaces", "Furnished bedrooms", "Bath spaces", "Walk-in closets", "Rooftop bar", "Terrace garden"],
    cover: { src: "/media/garden-residence-dlf-phase-i/cover.jpg", alt: "Façade in dark stone with recessed balconies" },
    gallery: [
      { src: "/media/garden-residence-dlf-phase-i/gallery-01.jpg", alt: "Long corridor with a marble floor and a lit niche" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-02.jpg", alt: "Kitchen with charcoal cabinetry and white stone counters" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-03.jpg", alt: "Bedroom with a cove ceiling and a floor-to-ceiling window" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-04.jpg", alt: "Terrace with a dark tiled floor and wrought-iron railing" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-05.jpg", alt: "Bathroom with a round lit mirror and a glass shower" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-06.jpg", alt: "Bedroom with a timber-framed glass door" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-07.jpg", alt: "Terrace walkway overlooking trees" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-08.jpg", alt: "Room with a hand-painted mural wall and cove ceiling" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-09.jpg", alt: "Living room with a marble floor and sliding glass doors" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-10.jpg", alt: "Kitchen opening onto a marble-floored room" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-11.jpg", alt: "Timber room divider with a circular inlay" },
      { src: "/media/garden-residence-dlf-phase-i/gallery-12.jpg", alt: "A pair of walnut doors in a marble hall" },
    ],
  },
  {
    slug: "the-triplex-dlf-phase-i",
    name: "The Triplex",
    placeholderName: true, // TODO(client): working title
    area: "DLF Phase I",
    city: "Gurugram",
    type: "Luxury triplex builder floor",
    summary: "A triplex with a private elevator, rooftop bar and terrace garden.",
    intro:
      "Three floors joined by a private elevator, with walk-in closets, generous bath spaces, and a rooftop bar and terrace garden at the top.",
    facts: { type: "Triplex builder floor", location: "DLF Phase I, Gurugram", configuration: "Triplex", size: ON_REQUEST, status: ON_REQUEST },
    highlights: ["Triplex", "Private elevator", "Rooftop bar"],
    features: ["Triplex", "Private elevator", "Bath spaces", "Walk-in closets", "Rooftop bar", "Terrace garden"],
    renders: true, // TODO(client): replace renders with photographs when available
    cover: { src: "/media/the-triplex-dlf-phase-i/cover.jpg", alt: "Architectural visualisation of the triplex: white-framed façade with planted terraces" },
    gallery: [
      { src: "/media/the-triplex-dlf-phase-i/gallery-01.jpg", alt: "Architectural visualisation of the triplex façade with curved terraces" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export const projectLabel = (p: Project) => `${p.area} — ${p.type}`;
