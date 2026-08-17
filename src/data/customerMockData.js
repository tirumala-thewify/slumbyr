import { products } from "./products";

export const mockUser = {
  firstName: "Surya",
  lastName: "Kumar",
  email: "surya@example.com",
  phone: "+44 7700 900123",
};

export const mockOrders = [
  {
    id: "SLM-1024",
    date: "2026-08-12",
    status: "Delivered",
    paymentStatus: "Paid",
    items: [
      { productId: 1, quantity: 1, price: 59.99 },
      { productId: 2, quantity: 1, price: 39.99 },
    ],
    discount: 0,
    shipping: 0,
    address: {
      name: "Surya Kumar",
      lines: ["12 Example Street", "London", "SW1A 1AA", "United Kingdom"],
      phone: "+44 7700 900123",
    },
  },
  {
    id: "SLM-1018",
    date: "2026-07-28",
    status: "Shipped",
    paymentStatus: "Paid",
    items: [{ productId: 3, quantity: 1, price: 44.99 }],
    discount: 5,
    shipping: 0,
    address: {
      name: "Surya Kumar",
      lines: ["12 Example Street", "London", "SW1A 1AA", "United Kingdom"],
      phone: "+44 7700 900123",
    },
  },
];

export const mockAddresses = [
  {
    id: "address-home",
    label: "Home",
    fullName: "Surya Kumar",
    phone: "+44 7700 900123",
    line1: "12 Example Street",
    line2: "",
    city: "London",
    region: "Greater London",
    postalCode: "SW1A 1AA",
    country: "United Kingdom",
    isDefault: true,
  },
];

export const hydrateOrder = (order) => ({
  ...order,
  items: order.items.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.productId),
  })),
});
