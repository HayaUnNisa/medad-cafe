export interface MenuItem {
  name: string;
  description: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

// Placeholder menu content — swap in real items, descriptions and prices.
export const menuCategories: MenuCategory[] = [
  {
    id: "coffee",
    title: "Signature Coffee",
    subtitle: "Hot & espresso-based",
    items: [
      { name: "MEDAD Signature Espresso", description: "Our house blend, roasted for a rich, balanced cup" },
      { name: "Spanish Latte", description: "Espresso, condensed milk, steamed milk" },
      { name: "Saudi Coffee (Qahwa)", description: "Traditional light-roast coffee with cardamom" },
      { name: "Flat White", description: "Double espresso, silky microfoam" },
    ],
  },
  {
    id: "cold",
    title: "Iced & Cold Brew",
    subtitle: "Chilled favorites",
    items: [
      { name: "Iced Americano", description: "Espresso over ice, served with cold water" },
      { name: "Cold Brew", description: "Slow-steeped for 18 hours, smooth and low-acid" },
      { name: "Iced Caramel Macchiato", description: "Espresso, vanilla, milk, caramel drizzle" },
      { name: "Matcha Iced Latte", description: "Ceremonial-grade matcha, oat milk" },
    ],
  },
  {
    id: "desserts",
    title: "Pastries & Desserts",
    subtitle: "Baked fresh daily",
    items: [
      { name: "New York Cheesecake", description: "Classic and creamy, with a berry compote" },
      { name: "Pistachio Croissant", description: "Buttery croissant filled with pistachio cream" },
      { name: "Basbousa", description: "Semolina cake soaked in syrup, topped with almonds" },
      { name: "Kunafa Cup", description: "Crisp kunafa, sweet cheese, pistachio crumble" },
    ],
  },
  {
    id: "more",
    title: "Fresh Juices & More",
    subtitle: "Something for everyone",
    items: [
      { name: "Seasonal Fresh Juice", description: "Pressed daily from seasonal fruit" },
      { name: "Sparkling Rose Lemonade", description: "Lemonade, rose water, soda" },
      { name: "Hot Chocolate", description: "Rich Belgian chocolate, steamed milk" },
      { name: "Herbal Tea Selection", description: "A rotating selection of loose-leaf teas" },
    ],
  },
];
