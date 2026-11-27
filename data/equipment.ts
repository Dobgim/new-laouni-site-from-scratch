/**
 * ============================================================
 *  EQUIPMENT CATALOGUE — categories, products and prices.
 *  Edit names, descriptions, prices and units here. Product IDs
 *  must stay unique (they're used by the quote builder).
 *  `image` is a key from config/images.ts.
 * ============================================================
 */
import { site } from "@/config/site";
import type { ImageKey } from "@/config/images";
import type { IconName } from "@/components/ui/Icon";

export type Product = {
  id: string;
  name: string;
  description: string;
  /** "From" price in the site currency */
  price: number;
  unit: string;
  image: ImageKey;
  /** Optional: floor area in m² (tents only — used by the guest calculator) */
  areaM2?: number;
};

export type QA = { q: string; a: string };

export type Category = {
  slug: string;
  name: string;
  navLabel: string;
  icon: IconName;
  image: ImageKey;
  heroTitle: string;
  metaTitle: string;
  metaDescription: string;
  blurb: string;
  intro: string;
  items: Product[];
  tips: QA[];
  faqs: QA[];
  related: string[];
  relatedPosts: string[];
};

const c = site.city;

export const categories: Category[] = [
  {
    slug: "furniture",
    name: "Furniture Hire",
    navLabel: "Furniture Hire",
    icon: "chair",
    image: "weddingRoundTable",
    heroTitle: `Furniture Hire for Weddings & Events in ${c}`,
    metaTitle: `Chair & Table Hire in ${c}`,
    metaDescription: `Tiffany chairs, round and trestle tables, lounge sets and cocktail tables for hire in ${c}. Clean, premium stock delivered and collected.`,
    blurb: "Tiffany chairs, banquet tables, lounge sets and cocktail tables.",
    intro:
      "From the ceremony aisle to the after-party lounge, our furniture is cleaned, checked and wrapped before every event. Mix classic Tiffany chairs with banquet tables and plush lounge pieces to create spaces your guests won't want to leave.",
    items: [
      { id: "tiffany-chair-gold", name: "Tiffany Chair — Gold", description: "Elegant gold Tiffany chair with white seat pad.", price: 35, unit: "per chair", image: "weddingAisle" },
      { id: "tiffany-chair-white", name: "Tiffany Chair — White", description: "Classic white Tiffany chair, ideal for ceremonies.", price: 35, unit: "per chair", image: "weddingChairs" },
      { id: "wimbledon-chair", name: "Wimbledon Chair", description: "White folding garden chair for ceremonies and lawns.", price: 18, unit: "per chair", image: "weddingGazebo" },
      { id: "round-table-10", name: "Round Table (10 seater)", description: "1.8m round banquet table seating 10 guests.", price: 85, unit: "per table", image: "ballroom" },
      { id: "trestle-table", name: "Trestle Table 1.8m", description: "Rectangular banquet table seating 8 guests.", price: 60, unit: "per table", image: "weddingLongTable" },
      { id: "cocktail-table", name: "Cocktail Poseur Table", description: "Tall standing table for cocktail-style events.", price: 95, unit: "per table", image: "networking" },
      { id: "lounge-set", name: "Velvet Lounge Set", description: "Couch, two armchairs and a coffee table.", price: 650, unit: "per set", image: "sofaVelvet" },
      { id: "ottoman", name: "Ottoman Pouf", description: "Soft round seating for lounges and chill areas.", price: 120, unit: "per item", image: "armchair" },
      { id: "bar-stool", name: "Bar Stool", description: "Modern bar stool to pair with cocktail tables.", price: 65, unit: "per stool", image: "cocktails" },
      { id: "kids-table-set", name: "Kiddies Table & 6 Chairs", description: "Child-sized table set for birthdays.", price: 75, unit: "per set", image: "partyCake" },
    ],
    tips: [
      { q: "How many chairs do I need?", a: "One chair per guest for a seated meal, plus 5% spare for VIPs and late RSVPs. For cocktail events plan seating for about 30% of guests." },
      { q: "Round tables or banquet tables?", a: "Round 10-seaters encourage conversation and suit weddings. Long trestle tables seat more people in the same space and create a striking family-style look." },
      { q: "How much space does each guest need?", a: "Allow roughly 1.2–1.5 m² per seated guest, including walkways. Our guest calculator on the quote page works this out for you." },
    ],
    faqs: [
      { q: "Are seat pads included with Tiffany chairs?", a: "Yes, every Tiffany chair comes with a clean white seat pad at no extra charge." },
      { q: "Do you set up the furniture?", a: "We can. Choose the 'include setup' option in the quote builder and our crew will place chairs and tables to your floor plan." },
      { q: "What is the minimum furniture order for delivery?", a: "Our minimum delivery order applies to the whole quote, not per category. See our booking terms on the pricing page." },
      { q: "Can I collect the furniture myself?", a: "Yes. Self-collection from our warehouse is welcome for smaller orders — ask us when you request your quote." },
      { q: "What if a chair is damaged at my event?", a: "Damaged or missing items are charged at replacement cost. Normal wear is never charged." },
    ],
    related: ["decor", "tents-marquees", "catering"],
    relatedPosts: ["how-many-chairs-and-tables-for-150-guests", "wedding-hire-checklist"],
  },
  {
    slug: "tents-marquees",
    name: "Marquee & Tent Hire",
    navLabel: "Marquee & Tent Hire",
    icon: "tent",
    image: "weddingTentDining",
    heroTitle: `Marquee & Stretch Tent Hire in ${c}`,
    metaTitle: `Tent & Marquee Hire in ${c}`,
    metaDescription: `Stretch tents, peg-and-pole marquees and gazebos for hire in ${c}. Expert installation, flooring, draping and lighting available.`,
    blurb: "Stretch tents, marquees, gazebos, draping and flooring.",
    intro:
      "A tent turns any garden, farm or parking lot into a venue. We supply and install stretch tents, frame marquees and gazebos — and dress them with liners, flooring and lighting so they feel like a ballroom inside.",
    items: [
      { id: "stretch-tent-10x15", name: "Stretch Tent 10m × 15m", description: "Seats about 100 guests at round tables. Installed by our crew.", price: 4500, unit: "per tent", image: "weddingTentDance", areaM2: 150 },
      { id: "stretch-tent-15x20", name: "Stretch Tent 15m × 20m", description: "Seats about 200 guests. Ideal for weddings and parties.", price: 7800, unit: "per tent", image: "weddingTentDining", areaM2: 300 },
      { id: "marquee-10x20", name: "Frame Marquee 10m × 20m", description: "Clear-span marquee with sidewalls, seats about 130.", price: 9500, unit: "per marquee", image: "weddingDrapedHall", areaM2: 200 },
      { id: "marquee-15x30", name: "Frame Marquee 15m × 30m", description: "Large clear-span marquee, seats about 300.", price: 16500, unit: "per marquee", image: "ballroom", areaM2: 450 },
      { id: "gazebo-3x3", name: "Gazebo 3m × 3m", description: "Pop-up gazebo for bars, food stations and golf days.", price: 450, unit: "per gazebo", image: "weddingGazebo", areaM2: 9 },
      { id: "tent-liner", name: "Ceiling Liner & Draping", description: "White pleated ceiling liner for a 10m × 20m area.", price: 1200, unit: "per section", image: "weddingDrapedHall" },
      { id: "tent-flooring", name: "Tent Flooring", description: "Interlocking flooring for level, dry floors.", price: 45, unit: "per m²", image: "danceFloor" },
      { id: "fairy-canopy", name: "Fairy Light Canopy", description: "Warm-white fairy light canopy for tent ceilings.", price: 950, unit: "per canopy", image: "partyToast" },
    ],
    tips: [
      { q: "What size tent do I need?", a: "Allow about 1.5 m² per guest for round-table seating, 1.2 m² for banquet seating and 0.8 m² for cocktail style. Add space for a dance floor, bar and buffet." },
      { q: "Stretch tent or marquee?", a: "Stretch tents are flexible, photogenic and work on uneven ground. Marquees have straight walls and are better for formal layouts and bad weather." },
      { q: "Do I need a site visit?", a: "For anything bigger than a gazebo we recommend a free site visit so we can check ground, access and anchoring." },
    ],
    faqs: [
      { q: "How long does installation take?", a: "Most stretch tents are installed in 3–5 hours. Large marquees are usually installed the day before your event." },
      { q: "Can tents be installed on paving or concrete?", a: "Yes. We use weighted anchors where pegs cannot be used. Tell us your surface when requesting a quote." },
      { q: "What happens if it rains?", a: "Our tents are waterproof. We can add sidewalls, flooring and gutters to keep guests dry." },
      { q: "Is installation included in the price?", a: "Yes, installation and takedown by our trained crew are included for all tents and marquees." },
      { q: "Do you need municipal approval?", a: "Large public events may need approval. We can provide engineering certificates for your application." },
    ],
    related: ["furniture", "sound-lighting", "infrastructure"],
    relatedPosts: ["stretch-tent-vs-marquee", "wedding-hire-checklist"],
  },
  {
    slug: "catering",
    name: "Catering Equipment",
    navLabel: "Catering Equipment",
    icon: "glass",
    image: "platedDining",
    heroTitle: `Catering Equipment Hire in ${c}`,
    metaTitle: `Catering Equipment & Crockery Hire in ${c}`,
    metaDescription: `Crockery, cutlery, glassware, linen, chafing dishes and bar equipment for hire in ${c}. Washed, polished and ready for your caterer.`,
    blurb: "Crockery, cutlery, glassware, linen and buffet equipment.",
    intro:
      "Everything your caterer and bar team need, delivered washed, polished and packed in crates. Return it dirty — we do the washing.",
    items: [
      { id: "dinner-plate", name: "Dinner Plate", description: "27cm white porcelain dinner plate.", price: 4.5, unit: "per plate", image: "platedDining" },
      { id: "side-plate", name: "Side Plate", description: "19cm white side plate for starters and dessert.", price: 3.5, unit: "per plate", image: "foodPlatter" },
      { id: "cutlery-set", name: "Cutlery Set", description: "Knife, fork and dessert spoon in polished steel.", price: 6, unit: "per set", image: "weddingTableFlowers" },
      { id: "wine-glass", name: "Wine Glass", description: "Classic stemmed wine glass.", price: 4.5, unit: "per glass", image: "wineToast" },
      { id: "water-tumbler", name: "Water Tumbler", description: "Heavy-base water glass.", price: 3.5, unit: "per glass", image: "weddingLongTable" },
      { id: "champagne-flute", name: "Champagne Flute", description: "Tall flute for toasts and welcome drinks.", price: 4.5, unit: "per glass", image: "partyToast" },
      { id: "round-tablecloth", name: "Round Tablecloth", description: "Floor-length white cloth for 10-seater rounds.", price: 45, unit: "per cloth", image: "weddingRoundTable" },
      { id: "trestle-tablecloth", name: "Trestle Tablecloth", description: "White cloth for 1.8m trestle tables.", price: 40, unit: "per cloth", image: "weddingLongTable" },
      { id: "linen-napkin", name: "Linen Napkin", description: "Pressed linen napkin, available in white and black.", price: 8, unit: "per napkin", image: "partyTableRed" },
      { id: "chafing-dish", name: "Chafing Dish", description: "Stainless steel buffet warmer with fuel holders.", price: 120, unit: "per dish", image: "buffet" },
      { id: "urn-20l", name: "Hot Water Urn 20L", description: "Electric urn for tea and coffee stations.", price: 150, unit: "per urn", image: "networking" },
      { id: "bar-fridge", name: "Bar Fridge", description: "Glass-door fridge for drinks.", price: 350, unit: "per fridge", image: "cocktails" },
    ],
    tips: [
      { q: "How many glasses per guest?", a: "Plan two glasses per guest for a seated dinner (wine and water) plus a champagne flute for toasts. For cocktail parties allow 3 glasses per guest because they get put down and lost." },
      { q: "How much crockery do I need?", a: "One dinner plate and one side plate per guest, plus 10% spare. Add dessert or bread plates if your menu needs them." },
      { q: "Do I need to wash before returning?", a: "No. Just scrape food off and pack items back into their crates. We wash everything." },
    ],
    faqs: [
      { q: "Is washing included?", a: "Yes. All crockery, cutlery and glassware are returned dirty and washed by us." },
      { q: "Do items come in crates?", a: "Yes, everything is delivered in clean, labelled crates for easy counting." },
      { q: "Do you supply chafing dish fuel?", a: "Fuel gel can be added to your order — ask when booking." },
      { q: "Can I order coloured linen?", a: "White is standard. Black, ivory and selected colours are available on request." },
      { q: "What about breakages?", a: "Breakages and missing items are charged at replacement cost after counting." },
    ],
    related: ["furniture", "decor", "infrastructure"],
    relatedPosts: ["how-many-chairs-and-tables-for-150-guests", "wedding-hire-checklist"],
  },
  {
    slug: "decor",
    name: "Décor & Styling",
    navLabel: "Décor & Styling",
    icon: "sparkle",
    image: "weddingCandles",
    heroTitle: `Event Décor & Styling Hire in ${c}`,
    metaTitle: `Wedding & Event Décor Hire in ${c}`,
    metaDescription: `Centrepieces, flower walls, arches, charger plates, candelabras and full event styling in ${c}. Hire décor or let our stylists dress your venue.`,
    blurb: "Centrepieces, flower walls, arches, chargers and candles.",
    intro:
      "Décor is where your event gets its personality. Hire individual pieces or let our stylists design and install a complete look — from ceremony arch to the last candle.",
    items: [
      { id: "centrepiece-floral", name: "Floral Centrepiece", description: "Premium faux floral arrangement with vase.", price: 250, unit: "per piece", image: "weddingTableFlowers" },
      { id: "candelabra", name: "Gold Candelabra", description: "Five-arm candelabra with LED candles.", price: 180, unit: "per piece", image: "weddingCandles" },
      { id: "charger-plate", name: "Gold Charger Plate", description: "Beaded gold charger under dinner plates.", price: 12, unit: "per plate", image: "weddingRoundTable" },
      { id: "flower-wall", name: "Flower Wall Backdrop", description: "2.4m × 2.4m floral backdrop for photos.", price: 2500, unit: "per wall", image: "weddingGazebo" },
      { id: "ceremony-arch", name: "Ceremony Arch", description: "Gold or white arch, flowers optional.", price: 1200, unit: "per arch", image: "weddingAisle" },
      { id: "aisle-runner", name: "Aisle Runner", description: "White 15m aisle runner.", price: 350, unit: "per runner", image: "weddingChairs" },
      { id: "marquee-letters", name: "Light-up Letters", description: "1.2m light-up letters (e.g. LOVE, 30, MR & MRS).", price: 300, unit: "per letter", image: "weddingSign" },
      { id: "lantern", name: "Lantern", description: "Black or gold lantern with LED candle.", price: 45, unit: "per lantern", image: "bonfire" },
    ],
    tips: [
      { q: "How many centrepieces do I need?", a: "One per guest table, plus two or three for the bridal or head table and welcome area." },
      { q: "Should I hire or buy décor?", a: "For one-off events hiring is far cheaper — and you don't have to store anything afterwards." },
      { q: "Can you match my colour theme?", a: "Yes. Send us your palette or mood board and we'll suggest pieces from our stock." },
    ],
    faqs: [
      { q: "Do you offer full styling?", a: "Yes — see our Décor & Styling package on the pricing page. Our team designs, installs and removes everything." },
      { q: "Are real flowers available?", a: "We work with partner florists for fresh flowers. Our own stock is high-quality faux florals." },
      { q: "Are candles real?", a: "We supply LED candles by default because many venues don't allow open flames." },
      { q: "Can I see décor before booking?", a: "Yes, book a showroom appointment at our warehouse." },
      { q: "When is décor installed?", a: "Usually on the morning of your event, or the day before for large venues." },
    ],
    related: ["furniture", "sound-lighting", "catering"],
    relatedPosts: ["wedding-hire-checklist", "stretch-tent-vs-marquee"],
  },
  {
    slug: "sound-lighting",
    name: "Sound & Lighting",
    navLabel: "Sound & Lighting",
    icon: "music",
    image: "festivalColour",
    heroTitle: `Sound & Lighting Hire in ${c}`,
    metaTitle: `Sound & Lighting Hire in ${c}`,
    metaDescription: `PA systems, microphones, DJ equipment, uplighters, fairy and festoon lights for hire in ${c}. Technicians available for every event.`,
    blurb: "PA systems, microphones, uplighters and festoon lights.",
    intro:
      "Good sound means every speech is heard. Good lighting turns a venue into an experience. We supply both — with a technician if you need one.",
    items: [
      { id: "pa-small", name: "PA System — Small", description: "Two speakers and mixer for up to 100 guests.", price: 1800, unit: "per day", image: "microphone" },
      { id: "pa-large", name: "PA System — Large", description: "Line-array style system for up to 500 guests.", price: 4500, unit: "per day", image: "bandStage" },
      { id: "wireless-mic", name: "Wireless Microphone", description: "Handheld wireless mic with receiver.", price: 350, unit: "per mic", image: "microphone" },
      { id: "dj-console", name: "DJ Console", description: "Pro DJ controller with booth monitor.", price: 1200, unit: "per day", image: "neonParty" },
      { id: "uplighter", name: "LED Uplighter", description: "Wireless colour-changing uplighter.", price: 180, unit: "per light", image: "galaHall" },
      { id: "fairy-lights", name: "Fairy Lights (10m)", description: "Warm-white fairy light string.", price: 120, unit: "per 10m", image: "partyToast" },
      { id: "festoon-lights", name: "Festoon Lights (20m)", description: "Vintage bulb festoon string for outdoor spaces.", price: 350, unit: "per 20m", image: "partyStringLights" },
      { id: "dancefloor-lighting", name: "Dance Floor Lighting Pack", description: "Moving heads, haze and controller.", price: 1500, unit: "per day", image: "festivalLights" },
    ],
    tips: [
      { q: "What size sound system do I need?", a: "A small PA covers speeches and background music for up to 100 guests. Live bands, outdoor events or more than 150 guests need a larger system." },
      { q: "How many uplighters for a room?", a: "As a rule, one uplighter every 2–3 metres along the walls gives an even wash of colour." },
      { q: "Do I need a technician?", a: "We recommend one for anything bigger than a small PA, and always for live bands and conferences." },
    ],
    faqs: [
      { q: "Do you provide a technician?", a: "Yes, technicians can be booked by the hour or for the full event." },
      { q: "Do I need power at the venue?", a: "Yes, or hire one of our generators. We'll advise on power requirements." },
      { q: "Can I connect my phone to the PA?", a: "Yes, every PA includes Bluetooth and aux inputs." },
      { q: "Do you supply a DJ?", a: "We hire equipment only, but can recommend trusted DJs." },
      { q: "Is outdoor equipment weatherproof?", a: "Festoon lights are outdoor rated. Speakers must be under cover." },
    ],
    related: ["staging", "infrastructure", "entertainment"],
    relatedPosts: ["stretch-tent-vs-marquee", "wedding-hire-checklist"],
  },
  {
    slug: "staging",
    name: "Staging & Production",
    navLabel: "Staging & Production",
    icon: "stage",
    image: "conferenceStage",
    heroTitle: `Staging & Production Hire in ${c}`,
    metaTitle: `Stage, Screen & Dance Floor Hire in ${c}`,
    metaDescription: `Modular stages, LED screens, projectors, truss, podiums and dance floors for hire in ${c}. Built and operated by our production crew.`,
    blurb: "Stages, LED screens, truss, podiums and dance floors.",
    intro:
      "Modular stages, LED screens and truss for conferences, launches, concerts and weddings — built safely by our production crew.",
    items: [
      { id: "stage-deck", name: "Stage Deck 1m × 2m", description: "Modular stage platform with adjustable legs.", price: 250, unit: "per deck", image: "conferenceStage" },
      { id: "stage-skirt", name: "Stage Skirting", description: "Black pleated skirting for stage edges.", price: 60, unit: "per metre", image: "conferenceHall" },
      { id: "podium", name: "Lectern / Podium", description: "Wooden or acrylic lectern for speeches.", price: 450, unit: "per day", image: "conferenceSpeaker" },
      { id: "led-screen", name: "LED Screen", description: "Indoor/outdoor LED video wall.", price: 1800, unit: "per m²", image: "conferenceScreen" },
      { id: "projector-screen", name: "Projector & Screen", description: "HD projector with 3m screen.", price: 1500, unit: "per day", image: "workshop" },
      { id: "truss-goalpost", name: "Truss Goalpost", description: "6m aluminium truss for lights and banners.", price: 2200, unit: "per structure", image: "purpleStage" },
      { id: "dance-floor", name: "Dance Floor", description: "Black, white or chequered panels.", price: 65, unit: "per m²", image: "danceFloor" },
    ],
    tips: [
      { q: "How big should my stage be?", a: "A speaker needs about 2m × 2m. A panel of four needs 4m × 3m. A five-piece band needs at least 6m × 4m." },
      { q: "LED screen or projector?", a: "LED screens are bright enough for daylight and outdoor events. Projectors are great value in darker indoor venues." },
      { q: "How big a dance floor?", a: "Plan about 0.3 m² per guest, assuming a third of guests dance at once." },
    ],
    faqs: [
      { q: "Are stages safe?", a: "Yes. All staging is built by our trained crew to the manufacturer's load ratings, with steps and handrails where needed." },
      { q: "Do you operate the screens?", a: "Yes, a technician operates LED screens and playback for the event." },
      { q: "Can stages be built outdoors?", a: "Yes, on level ground or with leg adjustments on uneven surfaces." },
      { q: "How early do you build?", a: "Usually the day before or the morning of the event, depending on size." },
      { q: "Can I add branding?", a: "Yes, we can mount your banners and backdrops on truss or stage fronts." },
    ],
    related: ["sound-lighting", "infrastructure", "furniture"],
    relatedPosts: ["stretch-tent-vs-marquee", "how-many-chairs-and-tables-for-150-guests"],
  },
  {
    slug: "infrastructure",
    name: "Event Infrastructure",
    navLabel: "Event Infrastructure",
    icon: "bolt",
    image: "electrician",
    heroTitle: `Generators, Toilets & Fencing Hire in ${c}`,
    metaTitle: `Generator, Toilet & Fencing Hire in ${c}`,
    metaDescription: `Event generators, luxury toilet trailers, portable toilets, crowd barriers, fencing, heaters and lighting towers for hire in ${c}.`,
    blurb: "Generators, luxury toilets, fencing, heaters and lighting towers.",
    intro:
      "The unglamorous essentials that keep an event running: reliable power, clean toilets, safe crowd control and warm guests.",
    items: [
      { id: "generator-20", name: "Generator 20kVA", description: "Silent diesel generator, fuel extra.", price: 2800, unit: "per day", image: "electrician" },
      { id: "generator-60", name: "Generator 60kVA", description: "For large tents, stages and catering.", price: 5500, unit: "per day", image: "lightingTech" },
      { id: "luxury-toilet", name: "Luxury Toilet Trailer", description: "Flushing toilets with basins and mirrors.", price: 4500, unit: "per day", image: "campervan" },
      { id: "chemical-toilet", name: "Portable Toilet", description: "Single chemical toilet, serviced.", price: 650, unit: "per unit", image: "lakesideParty" },
      { id: "crowd-barrier", name: "Crowd Barrier", description: "Steel barrier for queues and stages.", price: 45, unit: "per 2m", image: "festivalCrowd" },
      { id: "fence-panel", name: "Temporary Fence Panel", description: "3.5m mesh panel with base.", price: 85, unit: "per panel", image: "purpleStage" },
      { id: "patio-heater", name: "Patio Heater", description: "Gas patio heater, gas included.", price: 350, unit: "per heater", image: "bonfire" },
      { id: "lighting-tower", name: "Lighting Tower", description: "Mobile lighting tower for parking and outdoor areas.", price: 1800, unit: "per day", image: "concertSunset" },
    ],
    tips: [
      { q: "How many toilets do I need?", a: "As a guide, one toilet per 75 guests for a 6-hour event, more if alcohol is served. A luxury trailer serves around 150 guests." },
      { q: "What size generator?", a: "A 20kVA powers lighting and sound for a 150-guest tent. Add catering equipment, heaters or stage lighting and you'll need 60kVA or more." },
      { q: "How many heaters for winter?", a: "Roughly one patio heater per 15–20 guests in an open tent." },
    ],
    faqs: [
      { q: "Is fuel included with generators?", a: "Generators are delivered full. Extra fuel is charged at cost after the event." },
      { q: "Are toilets serviced?", a: "Yes, toilets are delivered clean and stocked, and serviced for multi-day events." },
      { q: "Do you supply an electrician?", a: "Yes, a qualified technician connects generators and distribution boards." },
      { q: "Do I need fencing for my event?", a: "Public events, festivals and events near roads or water usually do. Ask us for advice." },
      { q: "Is gas included with heaters?", a: "Yes, one full gas cylinder per heater." },
    ],
    related: ["tents-marquees", "sound-lighting", "transport"],
    relatedPosts: ["stretch-tent-vs-marquee", "wedding-hire-checklist"],
  },
  {
    slug: "entertainment",
    name: "Entertainment",
    navLabel: "Entertainment",
    icon: "balloon",
    image: "balloonsBright",
    heroTitle: `Party Entertainment Hire in ${c}`,
    metaTitle: `Jumping Castle, Photo Booth & Games Hire in ${c}`,
    metaDescription: `Jumping castles, photo booths, 360 video booths, lawn games, popcorn and candy floss machines for hire in ${c}.`,
    blurb: "Jumping castles, photo booths, games and snack machines.",
    intro:
      "Keep guests of every age entertained. Our entertainment hire is cleaned after every event and delivered with clear safety guidance.",
    items: [
      { id: "jumping-castle", name: "Jumping Castle", description: "Classic castle for kids up to 12.", price: 850, unit: "per day", image: "balloonsBright" },
      { id: "photo-booth", name: "Photo Booth (3 hours)", description: "Instant prints, props and attendant.", price: 2500, unit: "per event", image: "friendsDrinks" },
      { id: "booth-360", name: "360° Video Booth", description: "Slow-motion 360 videos shared instantly.", price: 3500, unit: "per event", image: "neonParty" },
      { id: "giant-jenga", name: "Giant Jenga", description: "Oversized wooden block game.", price: 350, unit: "per game", image: "lakesideParty" },
      { id: "lawn-games", name: "Lawn Games Bundle", description: "Croquet, ring toss, giant connect-four.", price: 650, unit: "per bundle", image: "golfClub" },
      { id: "popcorn-machine", name: "Popcorn Machine", description: "Includes kernels for 100 portions.", price: 450, unit: "per day", image: "partyCake" },
      { id: "candy-floss", name: "Candy Floss Machine", description: "Includes sugar and sticks for 100 portions.", price: 450, unit: "per day", image: "birthdayCake" },
    ],
    tips: [
      { q: "How much space does a jumping castle need?", a: "About 5m × 5m of level grass plus 1m clearance, and a power point within 25m." },
      { q: "How long should a photo booth run?", a: "Three hours suits most weddings and parties — start it after dinner when guests are relaxed." },
      { q: "What works for adults?", a: "Photo and 360 booths, giant games and snack machines are hits at corporate events and weddings." },
    ],
    faqs: [
      { q: "Are jumping castles supervised?", a: "An adult must supervise at all times. We can supply an attendant on request." },
      { q: "Can jumping castles be used in rain?", a: "No — for safety they must be switched off in rain or strong wind." },
      { q: "Do photo booths include prints?", a: "Yes, unlimited prints during your booked hours, plus a digital gallery." },
      { q: "Do you bring the snack ingredients?", a: "Yes, popcorn and candy floss machines include supplies for 100 portions." },
      { q: "Do you deliver on weekends?", a: "Yes, weekend delivery is our busiest time — book early." },
    ],
    related: ["furniture", "sound-lighting", "decor"],
    relatedPosts: ["wedding-hire-checklist", "how-many-chairs-and-tables-for-150-guests"],
  },
  {
    slug: "transport",
    name: "Golf Carts & Transport",
    navLabel: "Golf Carts & Transport",
    icon: "cart",
    image: "golfClub",
    heroTitle: `Golf Cart & Event Transport Hire in ${c}`,
    metaTitle: `Golf Cart & Shuttle Hire in ${c}`,
    metaDescription: `Golf carts, utility carts, VIP buggies with drivers and guest shuttles for weddings, golf days and large venues in ${c}.`,
    blurb: "Golf carts, utility carts, VIP buggies and guest shuttles.",
    intro:
      "Move guests, VIPs and supplies around large venues, wine farms, estates and golf courses — comfortably and on time.",
    items: [
      { id: "golf-cart-4", name: "Golf Cart 4-seater", description: "Electric cart, fully charged.", price: 1500, unit: "per day", image: "golfClub" },
      { id: "golf-cart-6", name: "Golf Cart 6-seater", description: "Extended electric cart for guest shuttles.", price: 1900, unit: "per day", image: "golfHole" },
      { id: "utility-cart", name: "Utility Cart", description: "Cart with cargo tray for crew and supplies.", price: 1200, unit: "per day", image: "warehouseAisle" },
      { id: "vip-buggy", name: "VIP Buggy with Driver", description: "Decorated buggy and driver for bridal parties and VIPs.", price: 2200, unit: "per day", image: "weddingCouple" },
      { id: "shuttle-22", name: "Guest Shuttle (22 seats)", description: "Bus with driver for venue transfers.", price: 3800, unit: "per day", image: "lakesideParty" },
    ],
    tips: [
      { q: "How many golf carts for a golf day?", a: "One cart per two players is standard, plus one or two for marshals and refreshments." },
      { q: "Do I need a shuttle?", a: "If parking is more than 300m from your venue, or guests are drinking, a shuttle keeps everyone safe and happy." },
      { q: "Can carts be decorated?", a: "Yes, we decorate VIP buggies for weddings at no extra charge." },
    ],
    faqs: [
      { q: "Who drives the golf carts?", a: "Guests may drive standard carts (licence required). VIP buggies and shuttles come with drivers." },
      { q: "Are carts charged?", a: "Yes, all carts arrive fully charged for a full day of use." },
      { q: "Can carts be used on roads?", a: "No — carts are for private property, estates and golf courses only." },
      { q: "Is insurance included?", a: "Basic cover is included. Damage from misuse is charged." },
      { q: "How far do shuttles travel?", a: "Shuttles cover all our service areas. Long-distance trips are quoted separately." },
    ],
    related: ["infrastructure", "entertainment", "tents-marquees"],
    relatedPosts: ["wedding-hire-checklist", "stretch-tent-vs-marquee"],
  },
];

export const allProducts: Product[] = categories.flatMap((cat) => cat.items);

export function getCategory(slug: string) {
  return categories.find((cat) => cat.slug === slug);
}

export function getProduct(id: string) {
  return allProducts.find((p) => p.id === id);
}

export function categoryOfProduct(id: string) {
  return categories.find((cat) => cat.items.some((p) => p.id === id));
}
