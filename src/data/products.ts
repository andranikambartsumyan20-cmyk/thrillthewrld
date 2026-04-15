export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Velocity E-Bike Jacket",
    price: 180,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000",
    category: "Outerwear",
    description: "Windproof, reflective, and designed for the emoto community. The Velocity jacket keeps you visible and warm at 50mph on your Sur-Ron."
  },
  {
    id: "2",
    name: "Asphalt Cargo Pants",
    price: 120,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=1000",
    category: "Bottoms",
    description: "Durable ripstop fabric with reinforced knees and secure zip pockets. Perfect for ripping trails on your Talaria and everyday wear."
  },
  {
    id: "3",
    name: "Volt Graphic Tee",
    price: 45,
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=1000",
    category: "Tops",
    description: "Heavyweight cotton tee featuring our signature high-voltage graphic. Boxy fit."
  },
  {
    id: "4",
    name: "Commuter Tech Hoodie",
    price: 95,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000",
    category: "Outerwear",
    description: "Water-resistant hoodie with a hidden face mask and full-face helmet-compatible hood. Ideal for E-Ride Pro sessions."
  },
  {
    id: "5",
    name: "Torque Riding Gloves",
    price: 60,
    image: "https://images.unsplash.com/photo-1517420879524-86d64ac2f339?auto=format&fit=crop&q=80&w=1000",
    category: "Accessories",
    description: "Leather and mesh construction with touchscreen-compatible fingertips and knuckle protection."
  },
  {
    id: "6",
    name: "Circuit Crossbody Bag",
    price: 75,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1000",
    category: "Accessories",
    description: "Compact, waterproof bag designed to sit tight against your chest while riding."
  }
];
