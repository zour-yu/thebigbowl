export const RESTAURANT_INFO = {
  name: "The Big Bowl",
  subtitle: "Vietnamese Cuisine",
  tagline: "Family recipes, served by the bowl.",
  description:
    "Family-run Vietnamese kitchen on Preston Street, Brighton, led by Chris and Brandon Vu using recipes passed down through generations.",
  owners: "Chris and Brandon Vu",
  address: {
    street: "54 Preston St",
    city: "Brighton",
    postcode: "BN1 2HE",
    country: "England",
    full: "54 Preston St, Brighton BN1 2HE, England",
  },
  rating: {
    score: 4.6,
    reviewCount: 484,
    label: "about 484 reviews",
  },
  hygieneRating: 5,
  links: {
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=The+Big+Bowl%2C+54+Preston+St%2C+Brighton+BN1+2HE",
    googleMapsEmbed:
      "https://maps.google.com/maps?q=The%20Big%20Bowl%2C%2054%20Preston%20St%2C%20Brighton%20BN1%202HE&t=&z=16&ie=UTF8&iwloc=&output=embed",
    instagram: "https://www.instagram.com/thebigbowlbrighton/",
    instagramHandle: "@thebigbowlbrighton",
    hashtag: "#whatsphodinner",
  },
  lunchSchedule: {
    title: "Friday Lunch Menu",
    timing: "Every Friday | 12:00 PM – 2:00 PM",
    note: "Friendly reminder: portions are slightly smaller compared to our A La Carte Menu to accommodate this lunch menu.",
  },
} as const;

export type MenuCategory =
  | "Starters"
  | "Pho"
  | "Rice Dishes"
  | "House Specials";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  description: string;
  isVegFriendly: boolean;
  isNationalDish?: boolean;
  badge?: string;
}

export const LUNCH_MENU_ITEMS: MenuItem[] = [
  // Starters (£3.50)
  {
    id: "starter-chicken-roll",
    name: "Chicken Summer Roll",
    category: "Starters",
    price: "£3.50",
    description: "1 fresh hand-rolled rice paper roll with chicken and crisp herbs. Choice of Peanut, Vinaigrette or Sweet Chilli dip.",
    isVegFriendly: false,
  },
  {
    id: "starter-prawn-roll",
    name: "King Prawn Summer Roll",
    category: "Starters",
    price: "£3.50",
    description: "1 fresh summer roll filled with king prawn, vermicelli and garden herbs. Choice of Peanut, Vinaigrette or Sweet Chilli dip.",
    isVegFriendly: false,
  },
  {
    id: "starter-avocado-roll",
    name: "Avocado Summer Roll",
    category: "Starters",
    price: "£3.50",
    description: "1 fresh plant-based summer roll with ripe avocado and crisp greens. Choice of Peanut, Vinaigrette or Sweet Chilli dip.",
    isVegFriendly: true,
    badge: "V",
  },

  // Pho (£10.00)
  {
    id: "pho-beef",
    name: "Beef Pho",
    category: "Pho",
    price: "£10.00",
    description: "Aromatic Vietnamese broth with flat rice noodles, tender beef and fresh herbs.",
    isVegFriendly: false,
    isNationalDish: true,
  },
  {
    id: "pho-veggie",
    name: "Veggie Pho",
    category: "Pho",
    price: "£10.00",
    description: "Fragrant vegetable pho broth with flat rice noodles, seasonal greens and fresh herbs.",
    isVegFriendly: true,
    isNationalDish: true,
    badge: "V",
  },
  {
    id: "pho-hanoi-rump",
    name: "Hanoi Rump Steak Pho",
    category: "Pho",
    price: "£10.00",
    description: "Traditional Hanoi-style pho topped with sliced rump steak and aromatic herbs.",
    isVegFriendly: false,
    isNationalDish: true,
  },
  {
    id: "pho-king-prawn",
    name: "King Prawn Pho",
    category: "Pho",
    price: "£10.00",
    description: "Light, savoury pho broth paired with succulent king prawns and rice noodles.",
    isVegFriendly: false,
    isNationalDish: true,
  },
  {
    id: "pho-chicken",
    name: "Corn Fed Chicken Pho",
    category: "Pho",
    price: "£10.00",
    description: "Comforting golden broth with tender corn fed chicken, rice noodles and fresh herbs.",
    isVegFriendly: false,
    isNationalDish: true,
  },
  {
    id: "pho-vegan-chicken",
    name: "Pho Vegan Chicken with Pak Choi",
    category: "Pho",
    price: "£10.00",
    description: "Plant-based vegan chicken and crisp pak choi in our fragrant noodle soup.",
    isVegFriendly: true,
    isNationalDish: true,
    badge: "V",
  },

  // Rice Dishes (£10.00)
  {
    id: "rice-chicken-curry",
    name: "Chicken Curry",
    category: "Rice Dishes",
    price: "£10.00",
    description: "Warming Vietnamese-style chicken curry served with steamed jasmine rice.",
    isVegFriendly: false,
  },
  {
    id: "rice-veggie-curry",
    name: "Veggie Curry",
    category: "Rice Dishes",
    price: "£10.00",
    description: "Fragrant vegetable curry served alongside steamed jasmine rice.",
    isVegFriendly: true,
    badge: "V",
  },
  {
    id: "rice-prawn-curry",
    name: "King Prawn Curry",
    category: "Rice Dishes",
    price: "£10.00",
    description: "Rich, aromatic king prawn curry served with fluffy steamed rice.",
    isVegFriendly: false,
  },

  // House Specials (£10.00)
  {
    id: "special-beef",
    name: "Beef House Special",
    category: "House Specials",
    price: "£10.00",
    description: "Chef's Friday lunch special prepared with tender beef and family-recipe seasoning.",
    isVegFriendly: false,
  },
  {
    id: "special-prawn-tofu",
    name: "King Prawn & Tofu",
    category: "House Specials",
    price: "£10.00",
    description: "House special combining king prawn and golden tofu in savoury Vietnamese flavours.",
    isVegFriendly: false,
  },
  {
    id: "special-vegan-chicken-mushroom",
    name: "Vegan Chicken & Mushroom",
    category: "House Specials",
    price: "£10.00",
    description: "Plant-based house special with vegan chicken and mushrooms.",
    isVegFriendly: true,
    badge: "V",
  },
  {
    id: "special-tofu-mushroom",
    name: "Tofu & Mushroom",
    category: "House Specials",
    price: "£10.00",
    description: "Golden tofu and mushrooms cooked in our signature house special style.",
    isVegFriendly: true,
    badge: "V",
  },
];

export const SUMMER_ROLL_DIPS = [
  "Peanut",
  "Vinaigrette",
  "Sweet Chilli",
] as const;

export const A_LA_CARTE_CATEGORIES = [
  { name: "Starters", note: "Summer rolls & small plates" },
  { name: "Pho", note: "Vietnam's national noodle soup" },
  { name: "Bun", note: "Vermicelli noodle bowls" },
  { name: "Rice Dishes", note: "Curries & fragrant rice plates" },
  { name: "House Specials", note: "Family-favourite mains" },
  { name: "Kids", note: "Smaller bowls for little diners" },
  { name: "Sides", note: "Extras to share at the table" },
  { name: "Extras", note: "Add-ons & dipping sauces" },
] as const;
