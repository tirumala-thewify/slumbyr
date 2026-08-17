export const categories = [
  {
    id: 1,
    name: "Pillows",
    slug: "pillows",
    description:
      "Support designed around the way you sleep. Explore pillows crafted for comfort, alignment and better mornings.",
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=85",
    status: "active",
    sortOrder: 1,
  },
  {
    id: 2,
    name: "Mattresses",
    slug: "mattresses",
    description:
      "Thoughtfully designed foundations for restorative, supported sleep.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=85",
    status: "active",
    sortOrder: 2,
  },
  {
    id: 3,
    name: "Mattress Toppers",
    slug: "mattress-toppers",
    description: "Comfort designed to add an extra layer to your sleep.",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1600&q=85",
    status: "active",
    sortOrder: 3,
  },
  {
    id: 4,
    name: "Protectors",
    slug: "protectors",
    description:
      "Quiet, breathable protection made for everyday peace of mind.",
    image:
      "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1600&q=85",
    status: "active",
    sortOrder: 4,
  },
  {
    id: 5,
    name: "Bedding",
    slug: "bedding",
    description: "Soft finishing layers for a calmer, more inviting bedroom.",
    image: "",
    status: "inactive",
    sortOrder: 5,
  },
];

export const activeCategories = categories
  .filter((category) => category.status === "active")
  .sort((a, b) => a.sortOrder - b.sortOrder);
