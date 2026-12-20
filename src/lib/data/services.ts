export type ServiceCategory =
  | "safety-nets"
  | "invisible-grills"
  | "cloth-hangers"
  | "sports-nets";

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

export const serviceCategoriesMeta: {
  id: ServiceCategory;
  name: string;
  href: string;
  image: string;
  alt: string;
  description: string;
}[] = [
  {
    id: "safety-nets",
    name: "Safety Nets",
    href: "/services/safety-nets",
    image: "/images/services/krithik-ap-balcony-safety-net.webp",
    alt: "Real apartment balcony enclosed with tensioned HDPE safety netting",
    description:
      "Knotted UV-stabilized HDPE safety netting and bird spikes tailored for balconies, children, indoor pets, open shafts, and ledges.",
  },
  {
    id: "invisible-grills",
    name: "Invisible Grills",
    href: "/services/invisible-grills",
    image: "/images/services/krithik-ap-balcony-invisible-grill.webp",
    alt: "Real apartment balcony fitted with vertical SS316 nylon-coated invisible grill cables",
    description:
      "Marine-grade SS316 stainless steel wires anchored inside powder-coated aluminium channels for balconies, sliding windows, and staircases.",
  },
  {
    id: "cloth-hangers",
    name: "Cloth Hangers",
    href: "/services/cloth-hangers",
    image: "/images/services/krithik-ap-ceiling-cloth-hanger.webp",
    alt: "Real ceiling-mounted stainless steel pulley cloth hanger fitted on an apartment balcony",
    description:
      "Space-saving ceiling pulley cloth drying racks with individual lift cords and corrosion-resistant stainless steel rods.",
  },
  {
    id: "sports-nets",
    name: "Sports & Cricket Nets",
    href: "/services/sports-nets",
    image: "/images/services/krithik-ap-sports-net.webp",
    alt: "Real outdoor sports turf enclosed with overhead and perimeter netting",
    description:
      "Heavy-duty knotted boundary and overhead netting for rooftop box cricket, coaching practice lanes, and multi-sport grounds.",
  },
];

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
      "/images/hero/krithik-ap-hero-balcony-net.webp",
    ],
    alt: "Real apartment balcony enclosed cleanly with white HDPE safety netting",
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
      "/images/hero/krithik-ap-hero-children-net.webp",
    ],
    alt: "Real child safety netting guarding a young child near an open apartment balcony",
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
      "/images/services/krithik-ap-balcony-net-detail.webp",
      "/images/services/krithik-ap-net-install-detail.webp",
    ],
    alt: "Real balcony pet netting enclosing a cat securely behind mesh barrier",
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
      "/images/services/krithik-ap-balcony-net-detail.webp",
      "/images/services/krithik-ap-net-install-detail.webp",
    ],
    alt: "Real green knotted pigeon safety net blocking birds from entering an apartment balcony",
  },
  {
    slug: "duct-area-safety-nets",
    name: "Duct Area Safety Nets",
    category: "safety-nets",
    categoryName: "Safety Nets",
    shortSummary:
      "Vertical and horizontal shaft netting sealing apartment ventilation ducts against bird nesting, falling objects, and debris.",
    intro:
      "Recessed plumbing and bathroom ventilation shafts in apartment blocks rapidly accumulate pigeon droppings and loose objects from upper storeys. Krithik Safety Nets & Invisible Grills spans UV-treated HDPE mesh across top, intermediate, and outer duct openings so air circulates cleanly while shafts stay enclosed.",
    idealFor:
      "Apartment utility light wells, central OTS shafts, bathroom ventilator setbacks, and tall residential blocks.",
    materialNotes:
      "Weather-resistant UV-stabilized HDPE netting anchored securely with galvanized or stainless eye fasteners and perimeter rope.",
    benefits: [
      "Stops pigeons from entering dark ventilation setbacks and nesting on ledges",
      "Catches accidental drops of laundry items or bathroom essentials in tall shafts",
      "Maintains clear daylight and upward stack airflow across every flat level",
      "Installed top-down or setback-by-setback based on building access",
      "Reduces foul odor near bathroom and kitchen exhaust louvers",
      "Low maintenance once stretched tightly across masonry walls",
    ],
    specsTable: [
      { label: "Protected Opening", value: "Vertical shafts, OTS wells, and setback gaps" },
      { label: "Mesh Grade", value: "Weather-stable knotted HDPE netting" },
      { label: "Edge Tension", value: "Heavy border cord laced through wall anchors" },
      { label: "Ventilation", value: "Full natural airflow preserved for exhaust fans" },
      { label: "Survey", value: "Roof and setback access check before written quote" },
    ],
    faqs: [
      {
        question: "How is a multi-storey duct opening measured before quoting?",
        answer:
          "Our technician checks width, length, and top terrace parapet attachment points—or individual flat setback frames—to map exact square footage.",
      },
      {
        question: "How long does enclosing an apartment duct shaft take?",
        answer:
          "Single-floor setback netting finishes within 2 to 3 hours, while multi-floor top-to-bottom shaft jobs typically wrap up in half a day.",
      },
      {
        question: "Do apartment societies approve duct area netting across shared shafts?",
        answer:
          "Yes, RWA committees frequently schedule shared duct netting because keeping pigeons out benefits all stacked flats along the shaft.",
      },
      {
        question: "What upkeep does a duct area safety net need?",
        answer:
          "Check top terrace tension lines once a year or after plumber/maintenance work inside the shaft.",
      },
    ],
    image: "/images/services/krithik-ap-duct-area-safety-net.webp",
    supportingImages: [
      "/images/services/krithik-ap-duct-shaft-detail.webp",
      "/images/services/krithik-ap-pigeon-net-detail.webp",
      "/images/materials/krithik-ap-hdpe-netting.webp",
      "/images/services/krithik-ap-balcony-net-detail.webp",
    ],
    alt: "Real vertical duct area safety net stretched cleanly across an apartment ventilation shaft",
  },
  {
    slug: "building-safety-nets",
    name: "Building & Construction Safety Nets",
    category: "safety-nets",
    categoryName: "Safety Nets",
    shortSummary:
      "Full-elevation facade netting and scaffolding safety nets protecting apartment exteriors, factory sheds, and active work sites.",
    intro:
      "Commercial buildings, apartment exteriors, and active construction sites require wide-span netting to contain debris, deter large flocks along open facades, and guard multi-storey scaffolding perimeters. Krithik Safety Nets & Invisible Grills surveys elevation heights and fits high-strength HDPE facade and industrial netting securely.",
    idealFor:
      "Apartment exterior elevations, under-construction multi-storey sites, commercial warehouses, and factory trusses.",
    materialNotes:
      "Heavy-gauge UV-treated HDPE facade mesh and dense scaffolding catch nets tied off to structural steel or masonry anchors.",
    benefits: [
      "Covers wide multi-floor elevations cleanly with minimal visual clutter",
      "Helps contain loose plaster, tools, and site debris around active floors",
      "Deters birds from nesting across open warehouse trusses and AC bays",
      "Flexible rigging options for concrete slabs, steel purlins, and bamboo/metal scaffolds",
      "Built for prolonged exposure to Andhra Pradesh sun and wind",
      "Scheduled around active site engineering or society timelines",
    ],
    specsTable: [
      { label: "Scope", value: "Building facades, warehouses, and construction scaffolding" },
      { label: "Netting Type", value: "Heavy-duty UV-stabilized HDPE exterior mesh" },
      { label: "Anchorage", value: "Structural tie points and perimeter tension cables" },
      { label: "Sun Durability", value: "UV-inhibited cordage for continuous outdoor use" },
      { label: "Quote Method", value: "On-site elevation & access inspection first" },
    ],
    faqs: [
      {
        question: "How do you estimate wide building elevation or factory net installations?",
        answer:
          "We inspect building height, anchor accessibility, parapet conditions, and roof tie-offs on site before providing an itemized written quotation.",
      },
      {
        question: "How many days or hours does building elevation netting take?",
        answer:
          "Smaller commercial setbacks finish in a day, while full multi-storey elevations are scheduled in planned phases depending on height and facade bays.",
      },
      {
        question: "Can apartment committees arrange facade netting during exterior painting?",
        answer:
          "Yes, coordinating facade or balcony netting right after exterior painting keeps masonry clean and avoids double scaffolding work.",
      },
      {
        question: "How should commercial building or warehouse nets be checked?",
        answer:
          "Inspect tie cables and corner tension points after severe cyclonic winds or site modifications.",
      },
    ],
    image: "/images/services/krithik-ap-building-safety-net.webp",
    supportingImages: [
      "/images/services/krithik-ap-construction-net-detail.webp",
      "/images/services/krithik-ap-factory-net-detail.webp",
      "/images/services/krithik-ap-duct-shaft-detail.webp",
      "/images/materials/krithik-ap-hdpe-netting.webp",
    ],
    alt: "Real full-elevation building safety net covering multi-storey apartment windows and AC ledges",
  },
  {
    slug: "bird-spikes",
    name: "Bird Spikes",
    category: "safety-nets",
    categoryName: "Safety Nets",
    shortSummary:
      "Weather-resistant polycarbonate and stainless ledge spikes that prevent pigeons from perching on parapets, window chajjas, and AC tops.",
    intro:
      "When narrow window sills, sunshades, signage boards, or rooftop parapets do not suit full-height netting, roosting birds perch repeatedly along flat edges. Krithik Safety Nets & Invisible Grills mounts slim, humane anti-bird spike strips along concrete ledges, AC brackets, and pipes so pigeons move on without harm.",
    idealFor:
      "Window chajjas, balcony parapet copings, rooftop AC boxes, solar frames, and building signage ledges.",
    materialNotes:
      "UV-resistant polycarbonate bases carrying closely spaced upward rods fixed cleanly with outdoor weatherproof adhesive or screws.",
    benefits: [
      "Targets narrow landing ledges where stretched netting isn't practical",
      "Humane deterrent preventing perching without injuring birds",
      "Low-profile clear or metallic finish blends quietly from ground view",
      "Secures firmly to concrete, granite copings, metal rails, and PVC pipes",
      "Stands up to intense rooftop heat and seasonal rain",
      "Minimal visual footprint along sleek apartment facades",
    ],
    specsTable: [
      { label: "Deterrent Design", value: "Rigid upward spike rows on modular base strip" },
      { label: "Base Material", value: "UV-resistant polycarbonate strip" },
      { label: "Mounting Method", value: "Outdoor waterproof adhesive or mechanical fasteners" },
      { label: "Typical Surfaces", value: "Parapet tops, sunshades, beams, and AC covers" },
      { label: "Site Assessment", value: "On-site running-length check prior to quoting" },
    ],
    faqs: [
      {
        question: "How is running length measured for balcony or chajja bird spikes?",
        answer:
          "We inspect ledge width and total running feet across parapets, pipes, and AC housings on site so strip coverage leaves no convenient landing gaps.",
      },
      {
        question: "How fast can bird spikes be fitted along apartment ledges?",
        answer:
          "Most residential chajja and balcony railing jobs finish in 1 to 2 hours once ledges are brushed dry.",
      },
      {
        question: "Do RWAs permit bird spikes along apartment exterior sills?",
        answer:
          "Because slim polycarbonate strips stay virtually unseen from street level, most apartment committees allow them when nets are restricted on street-facing ledges.",
      },
      {
        question: "What upkeep keeps bird spikes working cleanly?",
        answer:
          "Clear stray dry twigs or leaves occasionally so birds cannot pack nesting material over the strips.",
      },
    ],
    image: "/images/services/krithik-ap-bird-spikes.webp",
    supportingImages: [
      "/images/services/krithik-ap-spikes-detail.webp",
      "/images/services/krithik-ap-pigeon-net-detail.webp",
      "/images/services/krithik-ap-duct-shaft-detail.webp",
      "/images/services/krithik-ap-balcony-net-detail.webp",
    ],
    alt: "Real anti-bird spikes mounted cleanly along a white rooftop parapet ledge beside an AC unit",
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
      "/images/hero/krithik-ap-hero-invisible-grill.webp",
    ],
    alt: "Real multi-storey apartment balcony enclosed with tensioned SS316 invisible grill cables",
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
      "/images/materials/krithik-ap-aluminium-track.webp",
      "/images/services/krithik-ap-anchor-check-detail.webp",
    ],
    alt: "Real horizontal SS316 invisible grill wires secured neatly across an open apartment window",
  },
  {
    slug: "staircase-invisible-grills",
    name: "Staircase & Railing Invisible Grills",
    category: "invisible-grills",
    categoryName: "Invisible Grills",
    shortSummary:
      "Full-height SS316 invisible grill spans tailored for duplex staircases, mezzanine landings, and low balustrade railings.",
    intro:
      "Open-riser staircases, double-height foyers, and duplex landings look spacious yet leave vertical drops above low handrails. Krithik Safety Nets & Invisible Grills spans tensioned nylon-coated SS316 wires from ceiling slabs down to railing copings or stair stringers so families enjoy open sightlines with solid perimeter guarding.",
    idealFor:
      "Duplex villa staircases, open loft landings, upper balcony railings, and cantilevered concrete stairs.",
    materialNotes:
      "High-tensile SS316 stainless steel cables tensioned inside aluminium channels aligned neatly with concrete soffits and granite railings.",
    benefits: [
      "Closes tall void gaps along open duplex landings without heavy iron bars",
      "Maintains airy double-height light across living rooms and corridors",
      "Smooth nylon-jacketed steel wire protects hands along stair runs",
      "Precision track mounting along granite, wood, or masonry edges",
      "Cross-stiffener bracing prevents excess span flex on double heights",
      "Matches contemporary apartment and independent duplex interiors",
    ],
    specsTable: [
      { label: "Application", value: "Staircase voids, duplex landings, and rail spans" },
      { label: "Cable Construction", value: "SS316 marine-grade wire with clear nylon sleeve" },
      { label: "Channel Track", value: "Extruded powder-coated aluminium anchor track" },
      { label: "Bracing", value: "Horizontal cross-wire stiffeners on tall drops" },
      { label: "Site Check", value: "Floor-to-ceiling laser/tape survey before quote" },
    ],
    faqs: [
      {
        question: "How are angled or tall staircase voids measured accurately?",
        answer:
          "We measure vertical drop heights, step stringer offsets, and ceiling soffit anchor lines directly at your home to plan track alignment.",
      },
      {
        question: "How much time does a staircase invisible grill installation require?",
        answer:
          "Most residential duplex staircase or upper-landing setups take 4 to 6 hours depending on height and rail surface.",
      },
      {
        question: "Do invisible staircase grills suit internal duplex renovations?",
        answer:
          "Yes, they mount cleanly inside interior voids without altering building exteriors or heavy structural fabrication.",
      },
      {
        question: "What care is needed for staircase invisible grills indoors?",
        answer:
          "Wipe dust off cables and top tracks with a dry or damp microfiber cloth; the SS316 core requires zero repainting.",
      },
    ],
    image: "/images/services/krithik-ap-staircase-invisible-grill.webp",
    supportingImages: [
      "/images/services/krithik-ap-grill-install-detail.webp",
      "/images/services/krithik-ap-balcony-grill-detail.webp",
      "/images/services/krithik-ap-anchor-check-detail.webp",
      "/images/materials/krithik-ap-aluminium-track.webp",
    ],
    alt: "Real tall SS316 invisible grill installation guarding an apartment railing opening",
  },
  {
    slug: "ceiling-cloth-hangers",
    name: "Ceiling Cloth Hangers",
    category: "cloth-hangers",
    categoryName: "Cloth Hangers",
    shortSummary:
      "Pulley-operated overhead stainless steel drying rods mounted neatly onto balcony ceilings so floor space stays clear.",
    intro:
      "Floor-standing drying racks clutter apartment balconies and block walking space. Krithik Safety Nets & Invisible Grills installs smooth ceiling-mounted cloth hanger sets with independent drop-down rods—letting you lower individual pipes to load laundry, raise them up near the warm soffit, and keep your sit-out floor open.",
    idealFor:
      "2BHK and 3BHK utility balconies, main apartment sit-outs, and covered wash corridors needing clutter-free drying.",
    materialNotes:
      "Corrosion-resistant stainless steel drying pipes paired with heavy-duty nylon lift cords, wall cleat lock brackets, and ceiling pulley plates.",
    benefits: [
      "Frees 100% of balcony walking floor below raised laundry pipes",
      "Each pipe lowers independently for comfortable waist-level loading",
      "Multiple 4-rod, 5-rod, or 6-rod sizes matched to balcony ceiling span",
      "Warm upper-ceiling air circulation helps dry bedsheets and clothes evenly",
      "Clean wall-mounted cleat keeps pull cords neatly organized",
      "Installed cleanly alongside existing safety nets or invisible grills",
    ],
    specsTable: [
      { label: "Drying Pipes", value: "Corrosion-resistant stainless steel rods" },
      { label: "Pulley Mechanism", value: "Ceiling bracket rollers with nylon lift cords" },
      { label: "Wall Anchor", value: "Side wall cord-cleat locking rack" },
      { label: "Configuration", value: "4-rod, 5-rod, or 6-rod custom span length" },
      { label: "Site Check", value: "Ceiling slab, fan, and light fixture clearance check" },
    ],
    faqs: [
      {
        question: "What clearances are checked before mounting a ceiling cloth hanger?",
        answer:
          "During the site visit, our technician checks balcony ceiling width, inward door swing, wall light positions, and wall cleat placement so raised pipes clear everything cleanly.",
      },
      {
        question: "How long does ceiling cloth hanger fitting take?",
        answer:
          "A standard single-balcony pulley cloth hanger installation typically finishes within 1.5 to 2.5 hours.",
      },
      {
        question: "Can ceiling cloth hangers be fitted if our balcony already has a net?",
        answer:
          "Yes, ceiling brackets drill inside the soffit cleanly clear of perimeter safety net hooks and invisible grill tracks.",
      },
      {
        question: "How should pulley cords and stainless rods be maintained?",
        answer:
          "Distribute heavy wet bedsheets evenly across a rod before lifting, keep nylon cords free of sharp bends, and wipe rods clean periodically.",
      },
    ],
    image: "/images/services/krithik-ap-ceiling-cloth-hanger.webp",
    supportingImages: [
      "/images/services/krithik-ap-cloth-hanger-detail-1.webp",
      "/images/services/krithik-ap-cloth-hanger-detail-2.webp",
      "/images/services/krithik-ap-cloth-hanger-detail-3.webp",
      "/images/hero/krithik-ap-hero-cloth-hanger.webp",
    ],
    alt: "Real ceiling-mounted stainless steel pulley cloth hanger fitted cleanly on an apartment balcony",
  },
  {
    slug: "balcony-cloth-hangers",
    name: "Balcony Pulley Cloth Hangers",
    category: "cloth-hangers",
    categoryName: "Cloth Hangers",
    shortSummary:
      "Dual-purpose utility balcony cloth drying hangers engineered to sit neatly inside safety-netted or invisible-grill balconies.",
    intro:
      "Utility balconies housing washing machines and outdoor AC units leave very tight floor room for traditional stands. Krithik Safety Nets & Invisible Grills custom-positions wall-and-ceiling pulley drying lines around soffit beams and side walls so wet laundry dries overhead without blocking appliance doors or balcony views.",
    idealFor:
      "Narrow utility wash areas, glass-parapet balconies, and apartments combining invisible grills with concealed laundry drying.",
    materialNotes:
      "Powder-coated ceiling pulley brackets, stainless steel drying tubes, and wear-resistant braided cords anchored securely into overhead slab concrete.",
    benefits: [
      "Sized accurately for narrow wash corridors and L-shaped utility bays",
      "Sits above sliding window tops without obscuring views from living rooms",
      "Allows hanging sarees, towels, and long bedsheets without dragging on tiles",
      "Individual cord loops let residents drop only the rods needed",
      "Coordinates seamlessly when booked with pigeon nets or invisible grills",
      "Neatly finished side-wall cord organizer keeps ropes tangle-free",
    ],
    specsTable: [
      { label: "Mounting Position", value: "Overhead concrete slab + side cleat wall" },
      { label: "Tube Grade", value: "Stainless steel hollow drying pipes" },
      { label: "Lift Cord", value: "Braided nylon hoist cords per pipe" },
      { label: "Space Fit", value: "Custom pipe lengths cut for compact utility bays" },
      { label: "Survey", value: "Check for beams, AC piping, and door swings on site" },
    ],
    faqs: [
      {
        question: "Can balcony pulley cloth hangers fit narrow wash balconies?",
        answer:
          "Yes, we measure the clear ceiling bay between wall beams and trim pipe lengths on site so the rack clears doors and AC units cleanly.",
      },
      {
        question: "How fast can a utility balcony cloth hanger be installed?",
        answer:
          "Most utility balcony hanger installations wrap up in 1.5 to 2 hours including drilling and cord balancing.",
      },
      {
        question: "Do apartment societies allow ceiling pulley cloth hangers?",
        answer:
          "Yes, overhead ceiling racks keep wet clothes tucked above lower glass or metal railings—which apartment associations actively encourage.",
      },
      {
        question: "What simple care keeps a pulley hanger running smoothly?",
        answer:
          "Avoid overloading one side of a single rod and call us whenever old lift cords eventually need re-stringing after heavy household use.",
      },
    ],
    image: "/images/services/krithik-ap-balcony-cloth-hanger.webp",
    supportingImages: [
      "/images/services/krithik-ap-cloth-hanger-detail-3.webp",
      "/images/services/krithik-ap-cloth-hanger-detail-1.webp",
      "/images/hero/krithik-ap-hero-cloth-hanger.webp",
      "/images/services/krithik-ap-cloth-hanger-detail-2.webp",
    ],
    alt: "Real balcony pulley cloth hanger installed alongside vertical SS316 invisible grill cables",
  },
  {
    slug: "cricket-practice-nets",
    name: "Cricket Practice Nets",
    category: "sports-nets",
    categoryName: "Sports & Cricket Nets",
    shortSummary:
      "Heavy-duty knotted cricket net lanes and rooftop practice enclosures built for academies, schools, and home practice turfs.",
    intro:
      "Hard leather balls and tennis balls require dense knotted netting and properly tensioned overhead spans to stay inside practice lanes securely. Krithik Safety Nets & Invisible Grills surveys ground dimensions, pole spacing, and perimeter clearances to rig durable green or black cricket practice cages across terraces, schoolyards, and coaching turfs.",
    idealFor:
      "Cricket coaching academies, terrace practice pitches, apartment play zones, and commercial turf lanes.",
    materialNotes:
      "Thick-twine UV-stabilized HDPE knotted cricket netting rigged along overhead support wires and perimeter poles.",
    benefits: [
      "Absorbs hard cricket ball impacts cleanly across side walls and roof spans",
      "Sized accurately for single net lanes, twin lanes, or multi-pitch academies",
      "UV-treated HDPE cordage holds tensile strength outdoors year-round",
      "Reinforced perimeter ropes reduce edge sag over long pole spans",
      "Helps shield nearby windows, vehicles, and parked bikes from stray hits",
      "Custom lane dividers allow simultaneous batting practice sessions",
    ],
    specsTable: [
      { label: "Application", value: "Academy lanes, home practice bays, rooftop cages" },
      { label: "Cord Material", value: "Heavy-duty UV-stabilized knotted HDPE net" },
      { label: "Rigging", value: "Tensioned steel/rope overhead guides along poles" },
      { label: "Visibility", value: "Standard dark green or black sport mesh" },
      { label: "Quotation", value: "On-site lane dimensions & pole check first" },
    ],
    faqs: [
      {
        question: "How are cricket practice net dimensions measured on site?",
        answer:
          "We inspect lane length, width, existing MS pole heights, and overhead ceiling clearance at your ground or terrace before preparing a written quote.",
      },
      {
        question: "How long does installing a cricket practice lane enclosure take?",
        answer:
          "Hanging and tensioning netting onto prepared poles for 1 to 2 practice lanes usually completes in 4 to 8 hours; larger multi-lane turfs are planned per bay.",
      },
      {
        question: "Can rooftop cricket nets be added to school or apartment play areas?",
        answer:
          "Yes, rooftop nets with overhead roof panels help keep balls inside the play deck once roof parapet anchoring or structural poles are ready.",
      },
      {
        question: "How do academies maintain outdoor cricket practice nets?",
        answer:
          "Inspect bottom apron ties and high-impact batting-end panels monthly and tighten perimeter tension cords whenever needed.",
      },
    ],
    image: "/images/services/krithik-ap-cricket-practice-net.webp",
    supportingImages: [
      "/images/services/krithik-ap-cricket-turf-detail.webp",
      "/images/hero/krithik-ap-hero-sports-net.webp",
      "/images/services/krithik-ap-sports-turf-detail.webp",
      "/images/materials/krithik-ap-hdpe-netting.webp",
    ],
    alt: "Real green outdoor cricket practice net cage mounted over synthetic turf lanes",
  },
  {
    slug: "sports-nets",
    name: "Sports & Box Turf Nets",
    category: "sports-nets",
    categoryName: "Sports & Cricket Nets",
    shortSummary:
      "Wide-span overhead and boundary sports netting for box cricket arenas, football turfs, badminton courts, and multi-sport grounds.",
    intro:
      "Commercial box cricket turfs, multi-sport arenas, and institutional grounds rely on continuous side walls and overhead ceiling mesh to contain high-lofted shots cleanly. Krithik Safety Nets & Invisible Grills surveys turf spans, column layouts, and floodlight positions to rig wide-span outdoor sports netting tailored to your venue.",
    idealFor:
      "Box cricket turfs, futsal & football arenas, volleyball/badminton courts, and college sports grounds.",
    materialNotes:
      "Heavy knotted UV-inhibited HDPE sports netting joined seamlessly with heavy border ropes and overhead wire guides.",
    benefits: [
      "Continuous boundary + overhead netting prevents ball loss outside the turf",
      "Uniform tensioned roof panels minimize drooping under wind loads",
      "UV-treated outdoor twine handles direct sun and seasonal storms",
      "Custom cutouts planned around floodlight brackets and entry gates",
      "Suitable for new box turf setups or net replacement on existing poles",
      "Measured across full ground length, breadth, and column heights",
    ],
    specsTable: [
      { label: "Venue Types", value: "Box cricket turfs, football & multi-sport courts" },
      { label: "Mesh Grade", value: "High-strength UV-stabilized HDPE knotted net" },
      { label: "Overhead Support", value: "Multi-span tensioned ceiling wire rigging" },
      { label: "Bottom Apron", value: "Ground-edge border lacing along kerb walls" },
      { label: "Estimation", value: "Full venue measurement & pole inspection on site" },
    ],
    faqs: [
      {
        question: "What does a site inspection cover before quoting a full box turf net?",
        answer:
          "We measure ground perimeter, corner heights, span distances between vertical posts, overhead truss wiring requirements, and floodlight clearances.",
      },
      {
        question: "How long does netting a commercial sports turf take?",
        answer:
          "Depending on total square footage and height above the pitch, rigging an average box turf takes 1 to 3 days once pole structures stand ready.",
      },
      {
        question: "Can worn turf nets on an existing arena be replaced in sections?",
        answer:
          "Yes, high-wear side panels or roof bays can be measured and replaced independently without pulling down sound panels.",
      },
      {
        question: "What routine checks keep sports turf netting in shape?",
        answer:
          "Check post turnbuckles, bottom boundary ties, and gate overlaps monthly—especially after high winds.",
      },
    ],
    image: "/images/services/krithik-ap-sports-net.webp",
    supportingImages: [
      "/images/services/krithik-ap-sports-turf-detail.webp",
      "/images/services/krithik-ap-cricket-turf-detail.webp",
      "/images/hero/krithik-ap-hero-sports-net.webp",
      "/images/services/krithik-ap-factory-net-detail.webp",
    ],
    alt: "Real multi-sport box turf ground enclosed with tall boundary and overhead netting",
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
