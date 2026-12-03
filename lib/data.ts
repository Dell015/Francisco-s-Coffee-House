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

// Change these when new posters are posted. Photos go in assets/photos/promotions.
// The first poster is today's special. Add a poster here and it joins the swipe.
export const posters: { label: string; name: string; price: number | null; photo: string }[] = [
  { label: "Today’s special", name: "Tiramisu Cake", price: 250, photo: "tiramisu-poster" },
  { label: "Also from the counter", name: "Matcha Croissant", price: null, photo: "matcha-croissant-poster" },
  // Sample posters made for this prototype from the café's own photos. Remove once real ones exist.
  { label: "Sample poster", name: "Knafeh Pistachio Croissant", price: null, photo: "sample-knafeh-poster" },
  { label: "Sample poster", name: "Iced Matcha", price: null, photo: "sample-matcha-poster" },
  { label: "Sample poster", name: "Iced Coffee", price: null, photo: "sample-coffee-poster" },
];

export const menu: Item[] = [
  item("Bakery", "Tiramisu Cake", "tiramisu-poster", undefined, 250),
  item("Bakery", "Knafeh Pistachio Croissant", "knafeh-pistachio"),
  item("Bakery", "Knafeh Biscoff Croissant", "knafeh-biscoff"),
  item("Bakery", "Cookies & Cream Croissant", "cookies-and-cream"),
  item("Bakery", "Purple croissant", "purple-croissant"),
  item("Bakery", "Matcha Croissant", "matcha-croissant-poster"),
  item("Bakery", "Classic Cinnamon Roll"),
  item("Bakery", "Matcha Chunkie Cookies", "matcha-cookies", "Chewy, chunky and loaded with matcha in every bite."),
  item("Bakery", "Carrot Muffin with Cream Cheese", "carrot-muffins", "Homemade, for your sweet cravings."),
  item("Bakery", "Chocolate crinkles", "chocolate-crinkles"),
  item("Coffee beans", "Arabica Medium", "arabica-bags", "Quality coffee beans."),
  item("Coffee beans", "Arabica Dark", "arabica-bags", "Quality coffee beans."),
  item("Coffee beans", "Gingoog beans", "gingoog-bags", "Quality coffee beans."),
];

export const sampleNotes = ["Knafeh croissants are back at 3 PM.", "Try the Biscoff Matcha with a cinnamon roll."];
export const secretNote = "The lights are on. This note was hiding in the dark.";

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
