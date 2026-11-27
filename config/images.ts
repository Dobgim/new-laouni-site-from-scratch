/**
 * ============================================================
 *  ALL SITE IMAGES IN ONE PLACE.
 *  These are Unsplash placeholders. To use your own photos:
 *    1. Drop the file into /public/images/ (e.g. /public/images/hero.jpg)
 *    2. Change `src` below to "/images/hero.jpg"
 *    3. Update the `alt` text to describe your photo
 *  Every page, card and gallery reads from this file.
 * ============================================================
 */
export type SiteImage = { src: string; alt: string };

const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=75`;

export const images = {
  // ---- Weddings ----
  weddingTentDining: { src: u("1464366400600-7168b8af9bc3"), alt: "Tented wedding reception with white linen, glassware and floral centrepieces" },
  weddingAisle: { src: u("1469371670807-013ccf25f16a"), alt: "Outdoor wedding ceremony aisle lined with gold chairs and rose arrangements" },
  weddingGazebo: { src: u("1523438885200-e635ba2c371e"), alt: "Garden wedding gazebo dressed with hanging flowers and white chairs" },
  weddingLongTable: { src: u("1519225421980-715cb0215aed"), alt: "Long banquet table with white linen and fresh flowers for a wedding" },
  weddingTableFlowers: { src: u("1511795409834-ef04bbd61622"), alt: "Wedding dinner table set with crystal glasses and colourful flowers" },
  weddingRoundTable: { src: u("1561912774-79769a0a0a7a"), alt: "Round reception table with gold chairs, charger plates and blush florals" },
  weddingDrapedHall: { src: u("1510076857177-7470076d4098"), alt: "Reception hall with ceiling draping, fairy lights and a crystal chandelier" },
  weddingTentDance: { src: u("1482575832494-771f74bf6857"), alt: "Wedding guests dancing under a tent with bunting and festoon lights" },
  weddingCandles: { src: u("1525772764200-be829a350797"), alt: "Candle and rose centrepiece on a wedding table" },
  weddingCake: { src: u("1535254973040-607b474cb50d"), alt: "Tiered white wedding cake decorated with pink roses" },
  weddingChairs: { src: u("1522673607200-164d1b6ce486"), alt: "Two decorated ceremony chairs on a green lawn" },
  weddingSign: { src: u("1507504031003-b417219a0fde"), alt: "Rustic wooden Mr & Mrs wedding sign" },
  weddingKiss: { src: u("1583939003579-730e3918a45a"), alt: "Bride and groom kissing as guests throw confetti" },
  weddingCouple: { src: u("1546032996-6dfacbacbf3f"), alt: "Bride and groom embracing in a golden field" },
  weddingBride: { src: u("1519741497674-611481863552"), alt: "Bride holding a bouquet in warm evening light" },
  weddingRings: { src: u("1606800052052-a08af7148866"), alt: "Gold wedding rings on a white table" },
  weddingHands: { src: u("1529634806980-85c3dd6d34ac"), alt: "Couple's hands with wedding rings beside a bouquet" },
  weddingDrapes: { src: u("1520342868574-5fa3804e551c"), alt: "Couple framed by theatre drapes in black and white" },

  // ---- Corporate & conferences ----
  conferenceStage: { src: u("1587825140708-dfaf72ae4b04"), alt: "Conference stage with large screens and a seated audience" },
  conferenceHall: { src: u("1511578314322-379afb476865"), alt: "Conference hall set with round tables and projection screens" },
  conferenceAudience: { src: u("1540575467063-178a50c2df87"), alt: "Audience at a corporate conference" },
  conferenceSpeaker: { src: u("1544531586-fde5298cdd40"), alt: "Speaker addressing a large conference audience" },
  conferenceScreen: { src: u("1505373877841-8d25f7d46678"), alt: "Presenter on stage in front of a large LED screen" },
  expoCrowd: { src: u("1560439514-4e9645039924"), alt: "Busy exhibition hall seen from above" },
  seminar: { src: u("1559223607-a43c990c692c"), alt: "Seminar guests seated in rows listening to a talk" },
  workshop: { src: u("1591115765373-5207764f72e7"), alt: "Workshop presentation in a brick-walled venue" },
  galaHall: { src: u("1531058020387-3be344556be6"), alt: "Gala event in a grand hall with a stage screen" },
  ballroom: { src: u("1519167758481-83f550bb49b3"), alt: "Ballroom set with round banquet tables and chandeliers" },
  networking: { src: u("1515169067868-5387ec356754"), alt: "Guests networking over drinks at a corporate function" },
  microphone: { src: u("1475721027785-f74eccf877e2"), alt: "Stage microphone in front of an audience" },

  // ---- Parties & birthdays ----
  balloonsPastel: { src: u("1530103862676-de8c9debad1d"), alt: "Metallic pastel balloons for a party" },
  balloonsBright: { src: u("1504196606672-aef5c9cefc92"), alt: "Bunch of bright party balloons" },
  confetti: { src: u("1513151233558-d860c5398176"), alt: "Colourful confetti falling" },
  partyToast: { src: u("1527529482837-4698179dc6ce"), alt: "Friends toasting under fairy lights at a private party" },
  partyDinner: { src: u("1528605248644-14dd04022da1"), alt: "Guests enjoying a long-table dinner party" },
  partyTableRed: { src: u("1530023367847-a683933f4172"), alt: "Outdoor long table with red napkins and wine glasses" },
  partyStringLights: { src: u("1517457373958-b7bdd4587205"), alt: "Outdoor party under string lights" },
  birthdayCake: { src: u("1464349095431-e9a21285b5f3"), alt: "Rainbow birthday cake with sprinkles" },
  birthdayPlate: { src: u("1558636508-e0db3814bd1d"), alt: "Dessert plate with Happy Birthday written in chocolate" },
  partyCake: { src: u("1478145787956-f6f12c59624d"), alt: "Party cake slices with sprinkles and party hats" },
  cocktails: { src: u("1551024709-8f23befc6f87"), alt: "Three colourful cocktails on a bar counter" },
  whisky: { src: u("1470337458703-46ad1756a187"), alt: "Whisky poured over ice at an event bar" },
  wineToast: { src: u("1519671482749-fd09be7ccebf"), alt: "Guests raising wine glasses in a toast" },
  neonParty: { src: u("1566737236500-c8ac43014a67"), alt: "Party venue lit with neon light tunnel" },
  friendsDrinks: { src: u("1532635241-17e820acc59f"), alt: "Friends laughing with drinks at a garden party" },
  lakesideParty: { src: u("1470753937643-efeb931202a9"), alt: "Outdoor lakeside gathering with guests" },
  bonfire: { src: u("1478131143081-80f7f84ca84d"), alt: "Evening outdoor gathering around a fire" },

  // ---- Festivals & concerts ----
  festivalConfetti: { src: u("1492684223066-81342ee5ff30"), alt: "Confetti cannons firing over a festival crowd" },
  concertConfetti: { src: u("1505236858219-8359eb29e329"), alt: "Concert crowd under falling confetti" },
  stageConfetti: { src: u("1533174072545-7a4b6ad7a6c3"), alt: "Concert stage lights with confetti" },
  concertSunset: { src: u("1470229722913-7c0e2dbbafd3"), alt: "Festival crowd facing a stage lit in warm light" },
  festivalLights: { src: u("1501281668745-f7f57925c3b4"), alt: "Festival-goer filming colourful stage lights" },
  festivalColour: { src: u("1514525253161-7a46d19cd819"), alt: "Colourful stage lighting over a festival crowd" },
  concertCrowd: { src: u("1516450360452-9312f5e86fc7"), alt: "Concert crowd with hands raised in stage light" },
  heartHands: { src: u("1429962714451-bb934ecdc4ec"), alt: "Fan making a heart shape with hands at a concert" },
  goldenStage: { src: u("1459749411175-04bf5292ceea"), alt: "Crowd in front of a golden-lit stage" },
  festivalCrowd: { src: u("1540039155733-5bb30b53aa14"), alt: "Festival crowd under stage lights" },
  purpleStage: { src: u("1506157786151-b8491531f063"), alt: "Outdoor festival stage with truss and lights" },
  orangeStage: { src: u("1524368535928-5b5e00ddc76b"), alt: "Crowd silhouetted against an amber-lit stage" },
  colourFestival: { src: u("1496024840928-4c417adf211d"), alt: "Colour powder festival celebration" },
  bandStage: { src: u("1499364615650-ec38552f4f34"), alt: "Live band on a stage with blue lighting" },
  lasers: { src: u("1563784462386-044fd95e9852"), alt: "Laser light show above a crowd" },
  danceFloor: { src: u("1504609813442-a8924e83f76e"), alt: "Guests on a dance floor seen from above" },
  lightingTech: { src: u("1558618666-fcd25c85cd64"), alt: "Technician adjusting a stage light" },

  // ---- Golf & sporting ----
  golfHole: { src: u("1587174486073-ae5e5cff23aa"), alt: "Golf ball beside the hole on a green at sunrise" },
  golfClub: { src: u("1593111774240-d529f12cf4bb"), alt: "Golf club and ball on a fairway" },

  // ---- Furniture & catering ----
  loungeMinimal: { src: u("1567016376408-0226e4d0c1ea"), alt: "Minimal lounge furniture set" },
  sofaVelvet: { src: u("1555041469-a586c61ea9bc"), alt: "Emerald velvet couch for lounge hire" },
  armchair: { src: u("1586023492125-27b2c045efd7"), alt: "Mustard armchair in a styled lounge" },
  buffet: { src: u("1555244162-803834f70033"), alt: "Catering buffet with chafing dishes" },
  platedDining: { src: u("1414235077428-338989a2e8c0"), alt: "Plated fine dining with glassware" },
  foodPlatter: { src: u("1504674900247-0877df9cc836"), alt: "Plated event food" },

  // ---- Business / about ----
  warehouse: { src: u("1586528116311-ad8dd3c8310d"), alt: "Event hire warehouse with racked stock" },
  warehouseAisle: { src: u("1553413077-190dd305871c"), alt: "Warehouse aisle with organised shelving" },
  electrician: { src: u("1621905251189-08b45d6a269e"), alt: "Technician connecting event power" },
  team: { src: u("1600880292089-90a7e086ee0c"), alt: "Team hands joined together" },
  campervan: { src: u("1523987355523-c7b5b0dd90a7"), alt: "Outdoor site with caravan and umbrella at dusk" },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/** Returns the same image at a smaller width (for cards & thumbnails). */
export function sized(img: SiteImage, width: number) {
  return img.src.includes("images.unsplash.com") ? img.src.replace(/w=\d+/, `w=${width}`) : img.src;
}

/** Default social-share image */
export const ogImage = images.weddingTentDining;
