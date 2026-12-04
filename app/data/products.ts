// The shape of one product. Everything in the app is typed against this.
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string; // card art background color
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "orbit-watch",
    name: "Orbit Watch",
    tagline: "A fitness watch that lasts the whole week.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#2fbf9b",
    description:
      "Tracks runs, sleep and heart rate on a bright display that stays readable outdoors.",
    specs: ["Built-in GPS", "7-day battery", "Heart rate sensor", "5 ATM water resistant"],
  },
  {
    id: "trail-cam",
    name: "Trail Cam",
    tagline: "A pocket action camera for rough days out.",
    price: 249,
    category: "Gadgets",
    emoji: "📷",
    accent: "#ff8a5c",
    description:
      "A rugged camera with steady 4K video and a clip mount that fits a backpack strap.",
    specs: ["4K at 60fps", "Image stabilization", "Waterproof to 10m", "Clip mount"],
  },
  {
    id: "studio-cans",
    name: "Studio Cans",
    tagline: "Over-ear headphones with a wide, natural sound.",
    price: 159,
    category: "Audio",
    emoji: "🎶",
    accent: "#e0679a",
    description:
      "Comfortable closed-back headphones with soft cushions and a folding frame.",
    specs: ["40mm drivers", "30h battery", "Wired and wireless", "Folding frame"],
  },
  {
    id: "summit-high",
    name: "Summit High",
    tagline: "Grippy high-tops for trails and wet pavement.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#8a9a5b",
    description:
      "A supportive high-top with a lugged rubber outsole and a water-resistant upper.",
    specs: ["Lugged outsole", "Water-resistant", "Padded ankle", "410g per shoe"],
  },
  {
    id: "beam-lamp",
    name: "Beam Lamp",
    tagline: "A rechargeable light for desks and campsites.",
    price: 45,
    category: "Gadgets",
    emoji: "🔦",
    accent: "#e6b325",
    description:
      "A compact lamp with three brightness levels that doubles as an emergency power bank.",
    specs: ["3 brightness levels", "20h runtime", "USB-C charging", "Power bank output"],
  },
  {
    id: "stride-band",
    name: "Stride Band",
    tagline: "A slim tracker that counts every step.",
    price: 59,
    category: "Wearables",
    emoji: "📿",
    accent: "#4aa8d8",
    description:
      "A light activity band for steps, sleep and reminders, without a bulky screen.",
    specs: ["Step and sleep tracking", "14-day battery", "18g weight", "Swim-proof"],
  },
];

// Helper: look up one product by its id. Returns undefined if not found.
export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
