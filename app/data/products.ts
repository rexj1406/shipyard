// The shape of one product. Everything in the app is typed against this.
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  image: string; // path under public/, 920x690
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    image: "/products/wave-runner.jpg",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    image: "/products/pulse-buds.jpg",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "orbit-watch",
    image: "/products/orbit-watch.jpg",
    name: "Orbit Watch",
    tagline: "A fitness watch that lasts the whole week.",
    price: 199,
    category: "Wearables",
    description:
      "Tracks runs, sleep and heart rate on a bright display that stays readable outdoors.",
    specs: ["Built-in GPS", "7-day battery", "Heart rate sensor", "5 ATM water resistant"],
  },
  {
    id: "trail-cam",
    image: "/products/trail-cam.jpg",
    name: "Trail Cam",
    tagline: "A pocket action camera for rough days out.",
    price: 249,
    category: "Gadgets",
    description:
      "A rugged camera with steady 4K video and a clip mount that fits a backpack strap.",
    specs: ["4K at 60fps", "Image stabilization", "Waterproof to 10m", "Clip mount"],
  },
  {
    id: "studio-cans",
    image: "/products/studio-cans.jpg",
    name: "Studio Cans",
    tagline: "Over-ear headphones with a wide, natural sound.",
    price: 159,
    category: "Audio",
    description:
      "Comfortable closed-back headphones with soft cushions and a folding frame.",
    specs: ["40mm drivers", "30h battery", "Wired and wireless", "Folding frame"],
  },
  {
    id: "summit-high",
    image: "/products/summit-high.jpg",
    name: "Summit High",
    tagline: "Grippy high-tops for trails and wet pavement.",
    price: 149,
    category: "Sneakers",
    description:
      "A supportive high-top with a lugged rubber outsole and a water-resistant upper.",
    specs: ["Lugged outsole", "Water-resistant", "Padded ankle", "410g per shoe"],
  },
  {
    id: "beam-lamp",
    image: "/products/beam-lamp.jpg",
    name: "Beam Lamp",
    tagline: "A rechargeable light for desks and campsites.",
    price: 45,
    category: "Gadgets",
    description:
      "A compact lamp with three brightness levels that doubles as an emergency power bank.",
    specs: ["3 brightness levels", "20h runtime", "USB-C charging", "Power bank output"],
  },
  {
    id: "stride-band",
    image: "/products/stride-band.jpg",
    name: "Stride Band",
    tagline: "A slim tracker that counts every step.",
    price: 59,
    category: "Wearables",
    description:
      "A light activity band for steps, sleep and reminders, without a bulky screen.",
    specs: ["Step and sleep tracking", "14-day battery", "18g weight", "Swim-proof"],
  },
];

// Helper: look up one product by its id. Returns undefined if not found.
export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
