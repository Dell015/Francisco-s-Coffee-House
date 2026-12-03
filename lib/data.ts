// Single source of truth. null means not confirmed yet: the site shows "to confirm".
export const shop = {
  name: "Francisco’s Coffee House",
  address: "Taguinod St., Annafunan East, Tuguegarao City",
  phone: "0927 924 6006",
  hours: "Open 24 hours",
  alwaysOpen: true,
  facebook: "https://www.facebook.com/profile.php?id=61590547627697",
  // Google Maps plus code given by the project owner.
  mapStreet: "Tagunon St", // how Google Maps names the street
  plusCode: "JPVG+G9 Tuguegarao City, Cagayan",
  mapUrl: "https://www.google.com/maps/dir/?api=1&destination=JPVG%2BG9+Tuguegarao+City%2C+Cagayan",
  mapEmbed: "https://www.google.com/maps?q=JPVG%2BG9+Tuguegarao+City%2C+Cagayan&z=17&output=embed",
};

// Pastries and beans are not on the printed boards. Food and drinks are in lib/menu.ts.
export const categories = ["Bakery", "Coffee beans"] as const;
export type Category = (typeof categories)[number];
export type Item = { name: string; category: Category; photos: string[]; price: number | null; about?: string };

const item = (category: Category, name: string, photos: string | string[] = [], about?: string, price: number | null = null): Item =>
  ({ category, name, photos: [photos].flat(), about, price });

// Change this when a new special is posted. The photo goes in assets/photos/promotions.
export const special = { name: "Tiramisu Cake", price: 250, photo: "tiramisu-poster" };

export const menu: Item[] = [
  item("Bakery", "Tiramisu Cake", "tiramisu-poster", undefined, 250),
  item("Bakery", "Knafeh Pistachio Croissant", "knafeh-pistachio"),
  item("Bakery", "Knafeh Biscoff Croissant", "knafeh-biscoff"),
  item("Bakery", "Cookies & Cream Croissant", "cookies-and-cream"),
  item("Bakery", "Purple croissant", "purple-croissant"),
  item("Bakery", "Classic Cinnamon Roll"),
  item("Bakery", "Matcha Chunkie Cookies", "matcha-cookies", "Chewy, chunky and loaded with matcha in every bite."),
  item("Bakery", "Carrot Muffin with Cream Cheese", "carrot-muffins", "Homemade, for your sweet cravings."),
  item("Bakery", "Chocolate crinkles", "chocolate-crinkles"),
  item("Coffee beans", "Arabica Medium", "arabica-bags", "Quality coffee beans, available now."),
  item("Coffee beans", "Arabica Dark", "arabica-bags", "Quality coffee beans, available now."),
  item("Coffee beans", "Gingoog beans", "gingoog-bags", "Quality coffee beans, available now."),
];

export const sampleNotes = ["Knafeh croissants are back at 3 PM.", "Try the Biscoff Matcha with a cinnamon roll."];
export const secretNote = "You pedalled the lights on. This note was hiding in the dark.";

// From the café's posted guidelines. Number of stamps and rewards are not published yet.
export const loyaltyRules = [
  "Earn 1 stamp for every transaction.",
  "Present your loyalty card at the time of purchase to earn or redeem stamps.",
  "Stamps must be collected at the time of purchase.",
  "Stamps from different cards cannot be combined.",
  "Lost cards will not be replaced.",
  "Rewards are not exchangeable for cash.",
  "Rewards cannot be combined with other promotions, discounts or vouchers.",
];
