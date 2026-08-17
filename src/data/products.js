const photos = {
  butterfly: [
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1400&q=85",
    "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
    "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1200&q=85",
  ],
  classic: [
    "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=85",
  ],
  cool: [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=85",
  ],
  side: [
    "https://images.unsplash.com/photo-1616627561950-9f746e330187?auto=format&fit=crop&w=1000&q=85",
  ],
};
export const products = [
  {
    id: 1,
    slug: "the-butterfly",
    name: "The Butterfly",
    collectionImagePosition: "50% 42%",
    categorySlug: "pillows",
    status: "active",
    stock: 18,
    price: 59.99,
    oldPrice: 69.99,
    rating: 4.8,
    tag: "Orthopaedic Support",
    hoverImage: photos.butterfly[1],
    comparison: ["Neck pain", "Firm sculpted", "Back & side", "Moderate"],
    benefits: [
      "Sculpted cervical neck support",
      "Adaptive memory foam",
      "Designed for back & side sleepers",
    ],
    description:
      "The orthopaedic memory foam pillow built for serious neck pain.",
    images: photos.butterfly,
  },
  {
    id: 2,
    slug: "the-classic",
    name: "The Classic",
    collectionImagePosition: "50% 48%",
    categorySlug: "pillows",
    status: "active",
    stock: 31,
    price: 39.99,
    oldPrice: 49.99,
    rating: 4.8,
    tag: "Everyday Comfort",
    comparison: ["Everyday sleep", "Balanced", "All positions", "Moderate"],
    benefits: [
      "Everyday balanced comfort",
      "Supportive sleep feel",
      "Simple versatile design",
    ],
    description: "Balanced comfort for every kind of night.",
    images: photos.classic,
  },
  {
    id: 3,
    slug: "the-cool",
    name: "The Cool",
    collectionImagePosition: "50% 46%",
    categorySlug: "pillows",
    status: "active",
    stock: 6,
    price: 44.99,
    oldPrice: 54.99,
    rating: 4.8,
    tag: "Cooling Comfort",
    comparison: ["Hot sleepers", "Balanced", "All positions", "High"],
    benefits: [
      "Cooling comfort",
      "Breathable sleep surface",
      "Support through the night",
    ],
    description: "Breathable comfort for cooler sleep.",
    images: photos.cool,
  },
  {
    id: 4,
    slug: "the-side-sleeper",
    name: "The Side Sleeper",
    collectionImagePosition: "50% 44%",
    categorySlug: "pillows",
    status: "active",
    stock: 0,
    price: 49.99,
    oldPrice: 59.99,
    rating: 4.8,
    tag: "Side Sleeper Support",
    comparison: ["Side sleepers", "Contoured", "Side", "Moderate"],
    benefits: [
      "Contoured side-sleep support",
      "Helps keep the head level",
      "Supportive ergonomic shape",
    ],
    description: "Ergonomic support made for side sleepers.",
    images: photos.side,
  },
];
export const testimonials = [
  {
    quote:
      "I wake up without the neck stiffness I had simply accepted for years.",
    name: "Margaret L.",
  },
  {
    quote:
      "Supportive without feeling hard. It felt right from the very first night.",
    name: "James R.",
  },
  {
    quote: "Beautifully made, thoughtfully packed, and incredibly comfortable.",
    name: "Priya S.",
  },
];
