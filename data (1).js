const art = (c1, c2, label) =>
  "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${c1}"/><circle cx="200" cy="150" r="80" fill="${c2}"/><text x="200" y="158" font-size="26" text-anchor="middle" fill="#fff" font-family="sans-serif">${label}</text></svg>`);

export const products = [
  { id: 1, name: "Wireless Headphones", category: "Audio", price: 2499, desc: "Over-ear, 30-hour battery, soft ear cushions.", img: art("#1f3a5f", "#3d6fb0", "Audio") },
  { id: 2, name: "Smart Watch", category: "Wearables", price: 3999, desc: "Heart-rate, sleep tracking and 7-day battery.", img: art("#3b2f4a", "#7a5aa6", "Watch") },
  { id: 3, name: "Mechanical Keyboard", category: "Accessories", price: 3299, desc: "Hot-swappable switches with white backlight.", img: art("#2f4a3b", "#4f9a73", "Keys") },
  { id: 4, name: "Laptop Backpack", category: "Bags", price: 1499, desc: "Water-resistant, fits 15.6 inch laptops.", img: art("#5a3a2a", "#b0703d", "Bag") },
  { id: 5, name: "Bluetooth Speaker", category: "Audio", price: 1899, desc: "Portable, IPX6 splash-proof, deep bass.", img: art("#4a2f3a", "#a65a78", "Speaker") },
  { id: 6, name: "USB-C Hub", category: "Accessories", price: 1299, desc: "HDMI, USB 3.0 and card reader in one hub.", img: art("#2a4a52", "#3d9bb0", "Hub") }
];
