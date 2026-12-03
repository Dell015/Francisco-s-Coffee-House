// Transcribed from the café's printed menu boards (photos received 4 Dec 2026).
// Change a price here and both the website list and the printable sheets follow.
export type Row = { name: string; prices: (number | null)[]; photo?: string; star?: boolean };
export type Group = { id: string; title: string; sizes: string[]; rows: Row[] };

// A leading * is kept from the printed board. A "-" means that size is not offered.
const rows = (text: string): Row[] =>
  text.trim().split("\n").map((line) => {
    const [label, ...cells] = line.split("|").map((s) => s.trim());
    return { name: label.replace(/^\*/, ""), star: label.startsWith("*"), prices: cells.map((c) => (c === "-" ? null : Number(c))) };
  });

const cups = ["Hot 12oz", "Iced 16oz", "Iced 22oz"];

export const drinks: Group[] = [
  { id: "drinks", title: "Coffee", sizes: cups, rows: rows(`
    *Good Shot Soymilk | - | 220 | 240
    *Biscoff Crunch Latte | 160 | 190 | 220
    *Seasalt Cloud Latte | - | 190 | 220
    *Brown Sugar Oat Milk | - | 220 | 240
    *España Latina | 150 | 160 | 170
    Brewed Coffee | 100 | 115 | 130
    Americano | 100 | 110 | 120
    Cappuccino | 135 | 150 | 160
    Café Latte | 135 | 150 | 160
    Vanilla Latte | 150 | 160 | 170
    Caramel Latte | 140 | 150 | 160
    Caramel Macchiato | 150 | 160 | 170
    Salted Caramel Latte | 150 | 160 | 170
    Hazelnut Latte | 135 | 150 | 160
    Mocha Hazelnut Latte | 150 | 160 | 170
    Chocolate Latte | 150 | 160 | 170
    White Chocolate Latte | 150 | 160 | 170`) },
  { id: "non-coffee", title: "Non-coffee", sizes: cups, rows: rows(`
    Francisco’s Hot Chocolate | 160 | 170 | 180
    *Ube Hazelnut Latte | - | 190 | 200
    Purple Velvet Latte | - | 190 | 200
    Midnight Ube Brew | - | 220 | 240
    Choco Moo | - | 160 | 195`) },
  { id: "matcha", title: "Matcha", sizes: cups, rows: rows(`
    *Salted Cream Matcha | - | 220 | 240
    *Machonut | - | 200 | 220
    *Biscoff Matcha | - | 220 | 240
    Dirty Matcha | 180 | 190 | 210
    Matcha Latte | 170 | 180 | 190
    Strawberry Matcha | - | 180 | 190
    Blueberry Matcha | - | 180 | 190`) },
  { id: "frappe", title: "Frappe", sizes: ["16oz", "22oz"], rows: rows(`
    *Biscoff Frappe | 200 | 220
    *Seasalt Ube Frappe | 220 | 240
    *Berry Lychee Frappe | 190 | 210
    Strawberry Frappe | 180 | 200
    Mango Frappe | 180 | 200
    Blueberry Frappe | 180 | 200
    Matcha Frappe | 180 | 200`) },
  { id: "refreshers", title: "Refreshers", sizes: ["Iced 22oz"], rows: rows(`
    *Blue Ocean Cloud | 150
    *Lemonade Cucumber | 150
    *Strawberry Lemonade with Peppermint | 150
    Lychee Lemonade | 150
    Blueberry Lemonade | 150
    Mango Lemonade | 150`) },
  // The board prints all three sizes under "Hot".
  { id: "tea", title: "Brewed tea", sizes: ["Hot 12oz", "Hot 16oz", "Hot 22oz"], rows: rows(`
    Chamomile Tea | 155 | 165 | 175
    English Breakfast Tea | 155 | 165 | 175`) },
  { id: "add-ons", title: "Add-ons", sizes: ["Add"], rows: rows(`
    Espresso | 30
    Almond milk | 70
    Oat milk | 60
    Soy milk | 45
    Non-fat milk | 30
    Whole milk | 30
    Cold foam | 40
    Syrup | 30
    Sauce | 45
    Mango pearl | 20
    Lychee pearl | 20
    Strawberry pearl | 20`) },
];
drinks[2].rows[2].photo = "biscoff-matcha-pairing";

const food = (id: string, title: string, list: [string, number, string][]): Group =>
  ({ id, title, sizes: ["Price"], rows: list.map(([name, price, photo]) => ({ name, prices: [price], photo: `menu-${photo}` })) });

export const foods: Group[] = [
  food("rice-bowls", "Rice meals", [["Katsu Curry", 250, "katsu-curry"], ["Chicken Teriyaki", 250, "chicken-teriyaki"], ["Beef Gyudon", 250, "beef-gyudon"], ["Beef Salpicao", 250, "beef-salpicao"], ["Chicken Ala King", 230, "chicken-ala-king"], ["Spam and Egg", 230, "spam-and-egg"]]),
  food("silog", "Silog", [["Tapsilog", 200, "tapsilog"], ["Hotsilog", 200, "hotsilog"], ["Chicksilog", 200, "chicksilog"], ["Corned Beef Silog", 220, "corned-beef-silog"], ["Embotido Silog", 220, "embotido-silog"], ["Hungarian Silog", 230, "hungarian-silog"], ["Bacsilog", 230, "bacsilog"]]),
  food("pasta", "Pasta", [["Spaghetti", 180, "spaghetti"], ["Truffle Pasta", 180, "truffle-pasta"], ["Chicken Alfredo", 200, "chicken-alfredo"]]),
  food("soup-salad", "Soup and salad", [["Crab and Corn Soup", 150, "crab-corn-soup"], ["Mushroom Soup", 150, "mushroom-soup"], ["Caesar Salad", 150, "caesar-salad"]]),
  food("snacks", "To share", [["Fries", 150, "fries"], ["Salted Egg Wings", 180, "salted-egg-wings"], ["Nachos", 200, "nachos"], ["The Club", 200, "the-club"], ["Chicken Poppers", 220, "chicken-poppers"], ["Fish and Chips", 250, "fish-and-chips"]]),
];
