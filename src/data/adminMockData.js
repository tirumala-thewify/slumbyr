import { products } from "./products";

export const adminProducts = products.map((product, index) => ({
  ...product,
  sku: `SL-PIL-${String(index + 1).padStart(3, "0")}`,
  category: "Pillows",
  stock: [18, 31, 6, 0][index],
  threshold: 8,
  status: index === 3 ? "Draft" : "Active",
}));

export const orders = [
  {
    id: "SL1024",
    customer: "Margaret Lewis",
    email: "margaret@example.com",
    date: "16 Aug 2026",
    items: 2,
    total: 109.98,
    payment: "Paid",
    status: "Processing",
  },
  {
    id: "SL1023",
    customer: "James Reed",
    email: "james@example.com",
    date: "15 Aug 2026",
    items: 1,
    total: 44.99,
    payment: "Paid",
    status: "Shipped",
  },
  {
    id: "SL1022",
    customer: "Priya Shah",
    email: "priya@example.com",
    date: "14 Aug 2026",
    items: 3,
    total: 149.97,
    payment: "Pending",
    status: "Pending",
  },
  {
    id: "SL1021",
    customer: "David Cole",
    email: "david@example.com",
    date: "13 Aug 2026",
    items: 1,
    total: 59.99,
    payment: "Paid",
    status: "Delivered",
  },
];

export const customers = [
  {
    name: "Margaret Lewis",
    email: "margaret@example.com",
    orders: 4,
    spent: 249.96,
    lastOrder: "16 Aug 2026",
    status: "Active",
  },
  {
    name: "James Reed",
    email: "james@example.com",
    orders: 2,
    spent: 94.98,
    lastOrder: "15 Aug 2026",
    status: "Active",
  },
  {
    name: "Priya Shah",
    email: "priya@example.com",
    orders: 6,
    spent: 389.92,
    lastOrder: "14 Aug 2026",
    status: "Active",
  },
];

export const coupons = [
  {
    code: "WELCOME10",
    type: "Percentage",
    discount: "10%",
    usage: "42 / 100",
    start: "01 Aug 2026",
    expiry: "31 Dec 2026",
    status: "Active",
  },
  {
    code: "SLEEP20",
    type: "Fixed",
    discount: "£20",
    usage: "18 / 50",
    start: "01 Jul 2026",
    expiry: "30 Sep 2026",
    status: "Active",
  },
];

export const reviews = [
  {
    id: 1,
    rating: 5,
    product: "The Butterfly",
    customer: "Margaret L.",
    review: "I wake without the neck stiffness I had accepted for years.",
    date: "15 Aug 2026",
    status: "Approved",
  },
  {
    id: 2,
    rating: 4,
    product: "The Cool",
    customer: "James R.",
    review: "Comfortable and noticeably cooler through the night.",
    date: "14 Aug 2026",
    status: "Pending",
  },
  {
    id: 3,
    rating: 5,
    product: "The Classic",
    customer: "Priya S.",
    review: "Balanced support and beautifully packed.",
    date: "12 Aug 2026",
    status: "Approved",
  },
];

export const categories = [
  "Pillows",
  "Mattresses",
  "Mattress Toppers",
  "Protectors",
  "Bedding",
].map((name, index) => ({
  name,
  slug: name.toLowerCase().replaceAll(" ", "-"),
  description: `Manage the ${name.toLowerCase()} collection.`,
  status: index === 4 ? "Inactive" : "Active",
  sortOrder: index + 1,
}));

export const dashboardStats = [
  { label: "Total Products", value: "24", change: "+3 this month" },
  { label: "Orders", value: "128", change: "+12% this month" },
  { label: "Revenue", value: "£12,450", change: "+8.4% this month" },
  { label: "Low Stock", value: "4", change: "Needs attention" },
];

export const websiteContent = {
  heroEyebrow: "Thoughtful comfort, nightly",
  heroHeading: "Better support. Better sleep.",
  heroDescription:
    "With a focus on quality and design, Slumbyr curates products that enhance your everyday.",
  heroCta: "Shop Now",
  announcement:
    "Free Shipping · 24/7 Customer Support · Flexible Returns · SSL Secure",
};
