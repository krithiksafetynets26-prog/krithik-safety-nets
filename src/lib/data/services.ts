export type ServiceCategory = "safety-nets" | "invisible-grills";

export interface SpecItem {
  label: string;
  value: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  name: string;
  category: ServiceCategory;
  categoryName: string;
  shortSummary: string;
  intro: string;
  idealFor: string;
  materialNotes: string;
  benefits: string[];
  specsTable: SpecItem[];
  faqs: FAQItem[];
  image: string;
  supportingImages: string[];
  alt: string;
}

export const servicesList: ServiceItem[] = [
  {
    slug: "balcony-safety-nets",
    name: "Balcony Safety Nets",
    category: "safety-nets",
    categoryName: "Safety Nets",
    shortSummary:
      "Knotted HDPE balcony enclosures measured at your apartment so open sit-outs stay airy, sunlit, and guarded against falls.",
    intro:
      "Multi-storey flats around Vijayawada feature wide sit-outs that bring natural breeze indoors, yet low parapets and open gaps leave families exposed. Krithik Safety Nets & Invisible Grills fits custom-tensioned HDPE netting from slab soffit to parapet wall, keeping outdoor light intact without rigid metal bars.",
    idealFor:
      "Upper-floor apartments, corner wrap-around balconies, utility sit-outs, and duplex terraces needing everyday perimeter protection.",
    materialNotes:
      "UV-treated knotted HDPE twine laced onto a heavy border cord and anchored with corrosion-resistant masonry hooks.",
    benefits: [
      "Measured accurately for straight, L-shaped, and curved balcony layouts",
      "Keeps cross-breeze and morning sunlight flowing into adjacent rooms",
      "UV-stabilized polymer twine handles coastal humidity and summer glare",
      "Clean perimeter hook spacing around pillars, pipes, and ledges",
      "Subtle visual footprint from both inside living rooms and street level",
      "Site vacuuming and debris wipe-down once fitting concludes",
    ],
    specsTable: [
      { label: "Polymer Grade", value: "UV-treated knotted HDPE twine" },
      { label: "Anchoring Hardware", value: "Masonry wall hooks with tensioned edge rope" },
      { label: "Light & Airflow", value: "Open-mesh geometry preserving natural breeze" },
      { label: "Outdoor Resilience", value: "Suited for sun glare and monsoon showers" },
      { label: "Quotation Basis", value: "Doorstep dimension check prior to written quote" },
    ],
    faqs: [
      {
        question: "How do technicians measure an apartment balcony before quoting?",
        answer:
          "Our technician visits your Vijayawada flat, checks ceiling slab height, railing offsets, and corner bends with tape, presents physical twine samples, and writes down an exact quote on the spot.",
      },
      {
        question: "How many hours are needed to fit a typical balcony safety net?",
        answer:
          "A standard single or twin balcony job normally wraps up in 2 to 4 hours, depending on concrete hardness and corner cutouts.",
      },
      {
        question: "Do apartment societies permit balcony netting installations?",
        answer:
          "Most resident associations allow translucent or neutral HDPE netting anchored inside the inner slab face. Checking your society handbook beforehand avoids surprises.",
      },
      {
        question: "What simple upkeep keeps a balcony net in good condition?",
        answer:
          "Wipe light dust with a soft brush or rinse gently with plain water every few months, and avoid resting sharp tools against the taut cordage.",
      },
    ],
    image: "/images/services/krithik-ap-balcony-safety-net.webp",
    supportingImages: [
      "/images/services/krithik-ap-balcony-net-detail.webp",
      "/images/materials/krithik-ap-hdpe-netting.webp",
      "/images/services/krithik-ap-net-install-detail.webp",
      "/images/services/krithik-ap-anchor-check-detail.webp",
    ],
    alt: "HDPE balcony safety net stretched taut across a residential balcony opening",
  },
  {
    slug: "children-safety-nets",
    name: "Children Safety Nets",
    category: "safety-nets",
    categoryName: "Safety Nets",
    shortSummary:
      "Tightly laced child-protection netting spanning open railings, side gaps, and balcony openings for households with toddlers.",
    intro:
      "Active toddlers explore railings, low ledges, and balcony corners faster than adults anticipate. Krithik Safety Nets & Invisible Grills installs closely anchored HDPE safety mesh across full balcony heights and stair openings so parents can open sliding doors without constant worry.",
    idealFor:
      "Households with infants, toddlers, and school-age kids in upper-storey flats or homes with wide railing bars.",
    materialNotes:
      "Dense-pitch UV-stabilized HDPE netting anchored closely along top beams, side walls, and bottom rail bases to remove slack.",
    benefits: [
      "Seals wide gaps between vertical metal balusters and glass railing bases",
      "Dense hook placement prevents edges from pulling loose under pressure",
      "Smooth non-metallic twine eliminates sharp wire burrs near small hands",
      "Clear outward sightlines allow easy adult supervision indoors",
      "Custom trimmed around outdoor AC stands and drain pipes",
      "Clean removal option later with simple anchor-hole patching",
    ],
    specsTable: [
      { label: "Primary Role", value: "Toddler and child fall barrier for balconies" },
      { label: "Mesh Cord", value: "High-strength UV-stabilized HDPE twine" },
      { label: "Edge Tensioning", value: "Close-interval anchors with laced perimeter cord" },
      { label: "Touch Safety", value: "Smooth knotted finish free of metallic edges" },
      { label: "Pre-Install Check", value: "Full inspection of railing gaps and climb hazards" },
    ],
    faqs: [
      {
        question: "What spots are inspected during a child safety net site check?",
        answer:
          "We inspect lower railing clearances, side wall recesses, and adjacent AC ledges so every reachable opening is enclosed without blind gaps.",
      },
      {
        question: "How long does fitting children safety nets take in a 2BHK or 3BHK flat?",
        answer:
          "Covering main and utility balconies typically takes 2 to 4 hours, including hook drilling, border lacing, and dust cleanup.",
      },
      {
        question: "Are children safety nets acceptable to apartment management committees?",
        answer:
          "Yes, inside-mounted neutral netting rarely alters exterior elevation lines and is commonly approved across Vijayawada apartments once RWA color preferences are confirmed.",
      },
      {
        question: "How should families care for child safety netting over time?",
        answer:
          "Keep stools, planters, and climbable toys away from the balcony wall, rinse dust periodically, and call us for a hook check after exterior painting.",
      },
    ],
    image: "/images/services/krithik-ap-children-safety-net.webp",
    supportingImages: [
      "/images/services/krithik-ap-children-net-detail.webp",
      "/images/services/krithik-ap-balcony-net-detail.webp",
      "/images/services/krithik-ap-net-install-detail.webp",
      "/images/services/krithik-ap-anchor-check-detail.webp",
    ],
    alt: "Child fall-protection netting anchored across an open apartment railing",
  },
  {
    slug: "pet-safety-nets",
    name: "Pet Safety Nets",
    category: "safety-nets",
    categoryName: "Safety Nets",
    shortSummary:
      "Gap-sealed cat and small-dog balcony enclosures that let pets lounge in sunlight without slipping off upper ledges.",
    intro:
      "Indoor cats and curious dogs love sunbathing on balcony floors and watching birds outside, yet open parapets pose sudden fall risks. Krithik Safety Nets & Invisible Grills secures balconies and large window openings from ceiling slab to floor line so pets stay securely indoors.",
    idealFor:
      "Cat parents, small-dog owners, and multi-storey apartment residents wanting ventilated outdoor access for pets.",
    materialNotes:
      "Thicker-gauge UV-stabilized HDPE netting anchored tightly along bottom rail gaps, side corners, and pipe cutouts.",
    benefits: [
      "Encloses floor-to-ceiling openings including low railing gaps",
      "Firmly laced perimeter rope stops cats from nudging under corners",
      "Lets pets enjoy natural sunlight and outdoor breeze comfortably",
      "Handles Vijayawada heat and monsoon rain without rotting",
      "Neat cutouts around washing drains and split-AC piping",
      "Non-invasive mounting suited for owned and rented flats",
    ],
    specsTable: [
      { label: "Application", value: "Cat and small-dog balcony and window enclosure" },
      { label: "Twine Type", value: "Reinforced UV-treated HDPE mesh" },
      { label: "Bottom Seal", value: "Continuous perimeter cord anchored along floor rail" },
      { label: "Airflow", value: "Unrestricted breeze and daylight" },
      { label: "Measurement", value: "On-site check of railing clearance and ledges" },
    ],
    faqs: [
      {
        question: "How do you prevent cats from squeezing beneath balcony railings?",
        answer:
          "During the measurement visit, we inspect bottom gaps, drain cutouts, and side pillars so our border rope anchors flush against the parapet or floor slab.",
      },
      {
        question: "How much time does a pet net installation require?",
        answer:
          "Most single-balcony or multi-window pet enclosures finish within 2 to 4 hours.",
      },
      {
        question: "Do apartment associations allow pet balcony nets?",
        answer:
          "Most associations permit inside-mounted netting when clean, neutral twine is used. Confirming with your flat association office ensures smooth entry for our technicians.",
      },
      {
        question: "What maintenance is recommended for pet safety nets?",
        answer:
          "Check lower corners occasionally if your pet scratches or chews edges, and wash dust off with plain water. Contact us anytime if re-tensioning is needed.",
      },
    ],
    image: "/images/services/krithik-ap-pet-safety-net.webp",
    supportingImages: [
      "/images/services/krithik-ap-pet-net-detail.webp",
      "/images/materials/krithik-ap-hdpe-netting.webp",
      "/images/services/krithik-ap-net-install-detail.webp",
      "/images/services/krithik-ap-anchor-check-detail.webp",
    ],
    alt: "Gap-free pet enclosure netting securing an apartment balcony ledge",
  },
  {
    slug: "pigeon-safety-nets",
    name: "Pigeon Safety Nets",
    category: "safety-nets",
    categoryName: "Safety Nets",
    shortSummary:
      "Low-visibility anti-bird netting that stops pigeons from roosting on AC ledges, wash areas, and balconies without harming birds.",
    intro:
      "Roosting pigeons quickly turn clean utility balconies and AC outdoor units into messy nesting zones with droppings, feathers, and odor. Krithik Safety Nets & Invisible Grills installs humane, lightweight HDPE pigeon nets that block entry points cleanly while keeping daylight unobstructed.",
    idealFor:
      "Apartment utility balconies, split-AC compressor recesses, open kitchen wash areas, and recessed window projections.",
    materialNotes:
      "Fine-aperture UV-stabilized HDPE anti-bird netting stretched taut over stainless anchors so birds land elsewhere naturally.",
    benefits: [
      "Humane barrier that deters nesting without trapping or injuring birds",
      "Fine, low-glare twine maintains natural brightness in utility zones",
      "Shields AC units, laundry machines, and balcony tiles from droppings",
      "Tailored sealing around ceiling beams, vents, and rainwater pipes",
      "UV-treated material stays flexible through harsh summer heat",
      "Cuts down repetitive weekly balcony washing",
    ],
    specsTable: [
      { label: "Control Approach", value: "Humane physical exclusion netting" },
      { label: "Net Material", value: "Low-visibility UV-stabilized HDPE mesh" },
      { label: "Protected Zones", value: "Balconies, utility spaces, and AC recesses" },
      { label: "Daylight Impact", value: "High light transmission and full airflow" },
      { label: "Site Survey", value: "On-site check of roosting ledges and pipe gaps" },
    ],
    faqs: [
      {
        question: "How do you measure utility balconies that house AC outdoor units?",
        answer:
          "We inspect ceiling soffits, side walls, and AC bracket positions on site so the net seals pigeon entry paths while allowing practical service planning.",
      },
      {
        question: "How fast can pigeon safety nets be installed?",
        answer:
          "Standard balcony or utility wash area pigeon netting typically finishes in 1.5 to 3 hours.",
      },
      {
        question: "Will our apartment RWA object to pigeon nets on utility areas?",
        answer:
          "Utility pigeon nets are standard across Vijayawada apartments when fitted neatly inside the beam line. Ask your society if a specific net color is preferred.",
      },
      {
        question: "How do I clean pigeon nets after installation?",
        answer:
          "A light water rinse or soft duster removes surface dust, and you can call us if an AC technician ever needs a corner unlaced and re-tied.",
      },
    ],
    image: "/images/services/krithik-ap-pigeon-safety-net.webp",
    supportingImages: [
      "/images/services/krithik-ap-pigeon-net-detail.webp",
      "/images/hero/krithik-ap-hero-balcony-net.webp",
      "/images/services/krithik-ap-net-install-detail.webp",
      "/images/services/krithik-ap-anchor-check-detail.webp",
    ],
    alt: "Low-visibility pigeon exclusion net covering a utility balcony opening",
  },
  {
    slug: "balcony-invisible-grills",
    name: "Balcony Invisible Grills",
    category: "invisible-grills",
    categoryName: "Invisible Grills",
    shortSummary:
      "Nylon-coated SS316 marine-grade stainless steel cable grills mounted in aluminium tracks for open balcony views and child protection.",
    intro:
      "Heavy mild-steel bars darken living spaces, trap rust streaks, and spoil outdoor balcony views. Krithik Safety Nets & Invisible Grills installs slim SS316 stainless steel cable invisible grills anchored inside powder-coated aluminium tracks—giving modern Vijayawada balconies dependable perimeter protection with an unobstructed vista.",
    idealFor:
      "Modern high-rise balconies, river-facing apartments, and villas replacing bulky iron grills with clean architectural lines.",
    materialNotes:
      "Nylon-jacketed SS316 stainless steel wire cables tensioned inside heavy-duty aluminium track channels with stiffener cross-wires on tall spans.",
    benefits: [
      "Preserves open daylight and unobstructed street or skyline views",
      "SS316 marine-grade steel core encased in protective nylon coating",
      "Eliminates flaky paintwork and rust stains on parapet tiles",
      "Vertical or horizontal track configurations matched to balcony geometry",
      "Intermediate cross-stiffener wires reduce lateral cable deflection",
      "Sleek low-profile aesthetic favored by contemporary apartment towers",
    ],
    specsTable: [
      { label: "Wire Core", value: "SS316 stainless steel with protective nylon sleeve" },
      { label: "Mounting Profile", value: "Powder-coated extruded aluminium track" },
      { label: "Span Layout", value: "Vertical or horizontal tensioned cable runs" },
      { label: "Weather Resistance", value: "Built for humid air and monsoon moisture" },
      { label: "Survey", value: "Exact span, tile, and beam inspection prior to quote" },
    ],
    faqs: [
      {
        question: "What does a site visit check before installing balcony invisible grills?",
        answer:
          "We check parapet top material (granite, tile, or concrete), ceiling height, span width, and show real SS316 cable and aluminium channel samples before quoting.",
      },
      {
        question: "How long does balcony invisible grill installation take?",
        answer:
          "Depending on running balcony length and track fixing surfaces, installation generally takes 3 to 6 hours.",
      },
      {
        question: "Do modern apartment RWAs approve balcony invisible grills?",
        answer:
          "Yes, invisible grills are widely accepted by apartment associations because slim tensioned cables leave exterior elevations clean. We align vertical or horizontal layout to match society rules.",
      },
      {
        question: "How should balcony invisible grills be maintained?",
        answer:
          "Wipe the nylon-coated cables and aluminium tracks periodically with a damp cloth; no repainting is required.",
      },
    ],
    image: "/images/services/krithik-ap-balcony-invisible-grill.webp",
    supportingImages: [
      "/images/services/krithik-ap-balcony-grill-detail.webp",
      "/images/materials/krithik-ap-ss316-cable.webp",
      "/images/materials/krithik-ap-aluminium-track.webp",
      "/images/services/krithik-ap-grill-install-detail.webp",
    ],
    alt: "Nylon-coated SS316 stainless steel cable balcony invisible grill",
  },
  {
    slug: "window-invisible-grills",
    name: "Window Invisible Grills",
    category: "invisible-grills",
    categoryName: "Invisible Grills",
    shortSummary:
      "Reveal-mounted SS316 stainless steel cable window grills that protect kids and let fresh air flow into bedrooms and living areas.",
    intro:
      "Wide sliding windows keep bedrooms bright and airy, yet opening them without barriers poses risks when kids play nearby. Krithik Safety Nets & Invisible Grills fits compact aluminium-track invisible grills inside window reveals using SS316 nylon-coated wires so fresh breeze flows freely without prison-like iron bars.",
    idealFor:
      "Bedroom sliding windows, living room French windows, study windows, and flats where conventional protruding grills are disallowed.",
    materialNotes:
      "Slim reveal-mounted aluminium tracks carrying nylon-coated SS316 stainless steel cables aligned clear of sliding sashes and locks.",
    benefits: [
      "Allows windows to stay open for ventilation without blocking daylight",
      "Compact inside-reveal tracks clear sliding glass and mosquito shutters",
      "SS316 stainless steel resists atmospheric corrosion and staining",
      "Smooth wipe-clean cables without welded grill corners collecting grime",
      "Consistent cable spacing suited for household child fall protection",
      "Matches UPVC, anodised aluminium, and timber window surrounds",
    ],
    specsTable: [
      { label: "Wire Spec", value: "SS316 stainless steel cable with clear nylon coat" },
      { label: "Track Channel", value: "Compact reveal-mounted aluminium profile" },
      { label: "Frame Fit", value: "Compatible with UPVC, aluminium, and wood reveals" },
      { label: "Daylight Impact", value: "High clarity with minimal interior shadow" },
      { label: "Measurement", value: "Reveal depth and sash clearance check on site" },
    ],
    faqs: [
      {
        question: "How are window dimensions and sash clearances checked on site?",
        answer:
          "Our technician measures width, height, and masonry reveal depth on every window so tracks mount firmly without obstructing window handles or sliding mosquito tracks.",
      },
      {
        question: "How long does fitting invisible grills on apartment windows take?",
        answer:
          "A set of 3 to 6 residential windows typically completes within 3 to 5 hours in a single scheduled visit.",
      },
      {
        question: "Are window invisible grills permitted by apartment societies?",
        answer:
          "Because the track sits neatly inside the window masonry reveal without projecting outward, most RWAs approve them easily. Confirming with your society office is still good practice.",
      },
      {
        question: "How do I keep window invisible grills clean?",
        answer:
          "Run a soft damp microfiber cloth along the cables and track lip during normal window cleaning; avoid abrasive scouring pads.",
      },
    ],
    image: "/images/services/krithik-ap-window-invisible-grill.webp",
    supportingImages: [
      "/images/services/krithik-ap-window-grill-detail.webp",
      "/images/materials/krithik-ap-ss316-cable.webp",
      "/images/services/krithik-ap-grill-install-detail.webp",
      "/images/services/krithik-ap-anchor-check-detail.webp",
    ],
    alt: "Reveal-mounted SS316 stainless steel cable invisible grill on an apartment window",
  },
];

export const servicesBySlug: Record<string, ServiceItem> = Object.fromEntries(
  servicesList.map((service) => [service.slug, service])
);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesBySlug[slug];
}

export function getServicesByCategory(category: ServiceCategory): ServiceItem[] {
  return servicesList.filter((service) => service.category === category);
}
