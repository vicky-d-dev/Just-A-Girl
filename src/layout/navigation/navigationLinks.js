export const NAV_ITEMS = 
[
  { id: 1, label: "Home", path: "/" },
  {
    id: 2,
    label: "Shop",
    path: "/shop",
    sub: [
      { id: "skinsanctuary", label: "D'Glow Rooms", path: "/skinsanctuary" },
      { id: "accessories", label: "Accessory Vault", path: "/accessories" },
      { id: "fashionedits", label: "Fashion Lounge", path: "/fashionedits" },
      { id: "girlyspacedecor", label: "Girly Heaven", path: "/girlyspacedecor" }
    ]
  },
  { id: 3, label: "About", path: "/aboutUs" },
  {
    id: 4,
    label: "Services",
    path: "/services",
    sub: [
      { id: "consultations", label: "Beauty Consultation", path: "/consultations" },
      { id: "shopping-assistance", label: "Shopping Assistance", path: "/personal-shopper" }
    ]
  },
  { id: 5, label: "Contact", path: "/contact-us" }
];
