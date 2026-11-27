/**
 * ============================================================
 *  GALLERY — add your own event photos here.
 *  `image` is a key from config/images.ts.
 *  `tall: true` makes the photo taller in the masonry grid.
 * ============================================================
 */
import type { ImageKey } from "@/config/images";

export const galleryFilters = ["All", "Weddings", "Corporate", "Parties", "Festivals"] as const;
export type GalleryFilter = (typeof galleryFilters)[number];

export type GalleryItem = { image: ImageKey; category: Exclude<GalleryFilter, "All">; caption: string; tall?: boolean };

export const gallery: GalleryItem[] = [
  { image: "weddingTentDining", category: "Weddings", caption: "Tented reception with white linen", tall: true },
  { image: "galaHall", category: "Corporate", caption: "Gala dinner with stage and screens" },
  { image: "festivalConfetti", category: "Festivals", caption: "Festival stage and confetti cannons" },
  { image: "partyToast", category: "Parties", caption: "Garden party under fairy lights", tall: true },
  { image: "weddingAisle", category: "Weddings", caption: "Ceremony aisle with gold chairs" },
  { image: "conferenceStage", category: "Corporate", caption: "Conference stage and LED screens", tall: true },
  { image: "weddingDrapedHall", category: "Weddings", caption: "Draped hall with chandelier" },
  { image: "concertSunset", category: "Festivals", caption: "Outdoor concert at sunset" },
  { image: "balloonsPastel", category: "Parties", caption: "Birthday balloon styling" },
  { image: "weddingRoundTable", category: "Weddings", caption: "Round table with gold chargers", tall: true },
  { image: "networking", category: "Corporate", caption: "Cocktail function" },
  { image: "festivalColour", category: "Festivals", caption: "Stage lighting show", tall: true },
  { image: "partyStringLights", category: "Parties", caption: "Festoon-lit party" },
  { image: "weddingTentDance", category: "Weddings", caption: "Dance floor under the tent" },
  { image: "ballroom", category: "Corporate", caption: "Banquet setup for 300", tall: true },
  { image: "purpleStage", category: "Festivals", caption: "Truss and festival stage" },
  { image: "birthdayCake", category: "Parties", caption: "Dessert table" },
  { image: "weddingCandles", category: "Weddings", caption: "Candle and rose centrepiece" },
  { image: "expoCrowd", category: "Corporate", caption: "Exhibition hall" },
  { image: "friendsDrinks", category: "Parties", caption: "Garden celebration", tall: true },
  { image: "heartHands", category: "Festivals", caption: "Main-stage moment" },
  { image: "weddingGazebo", category: "Weddings", caption: "Floral ceremony gazebo" },
];
