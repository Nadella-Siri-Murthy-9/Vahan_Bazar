// app-data.js
// Shared dataset used by multiple pages (Home, Bikes, Details, Launches, Sell, Finders, Compare)

window.BIKES = [
  {
    id: "yamaha-r15-v4",
    name: "Yamaha R15 V4",
    brand: "Yamaha",
    price: 180000,
    fuel: "Petrol",
    category: "Sports",
    specs: {
      engine: "155cc, Liquid Cooled",
      mileage: "45 kmpl",
      power: "18.4 PS",
      torque: "14.2 Nm"
    },
    images: [
      "Yamaha R15 V4.jpg",
      "YamahaDuplicate1.jpg",
      "YamahaDuplicate2.jpg",
      "YamahaDuplicate3.jpg"
    ]
  },
  {
    id: "ktm-duke-200",
    name: "KTM Duke 200",
    brand: "KTM",
    price: 210000,
    fuel: "Petrol",
    category: "Commuter",
    specs: {
      engine: "199.5cc, Liquid Cooled",
      mileage: "35 kmpl",
      power: "25 PS",
      torque: "19.2 Nm"
    },
    images: [
      "KTM Duke 200.jpg",
      "KTM_2.jpg",
      "KTM_3.jpg"
    ]
  },
  {
    id: "ola-s1-pro",
    name: "Ola S1 Pro",
    brand: "Ola",
    price: 140000,
    fuel: "Electric",
    category: "Commuter",
    specs: {
      battery: "3.97 kWh",
      range: "181 km (claimed)",
      topSpeed: "115 kmph"
    },
    images: [
      "Ola S1 Pro.jpg",
      "Ola2.jpg",
      "Ola3.jpg"
    ]
  },
  {
    id: "honda-activa-6g",
    name: "Honda Activa 6G",
    brand: "Honda",
    price: 75000,
    fuel: "Petrol",
    category: "Scooter",
    specs: {
      engine: "109.51cc",
      mileage: "50 kmpl"
    },
    images: [
      "Honda Activa 6G.jpg",
      "Activa2.jpg"
    ]
  },
  {
    id: "royal-enfield-classic-350",
    name: "Royal Enfield Classic 350",
    brand: "Royal Enfield",
    price: 210000,
    fuel: "Petrol",
    category: "Cruiser",
    specs: {
      engine: "349cc",
      mileage: "35 kmpl"
    },
    images: [
      "Royal Enfield Classic 350.jpg",
      "RE2.jpg"
    ]
  },
  {
    id: "tvs-iqube",
    name: "TVS iQube",
    brand: "TVS",
    price: 120000,
    fuel: "Electric",
    category: "Scooter",
    specs: { range: "75 km (city)" },
    images: [
      "TVS iQube.jpg",
      "iQube2.jpg"
    ]
  },
  {
    id: "bajaj-avenger-220",
    name: "Bajaj Avenger 220",
    brand: "Bajaj",
    price: 140000,
    fuel: "Petrol",
    category: "Cruiser",
    specs: {},
    images: [
      "Bajaj Avenger  200.jpg"
    ]
  },
  {
    id: "re-guerrilla-450",
    name: "Royal Enfield Guerrilla 450",
    brand: "Royal Enfield",
    price: 260000,
    fuel: "Petrol",
    category: "Sports",
    specs: {
      engine: "452cc, Liquid Cooled",
      mileage: "27 kmpl",
      power: "40 PS",
      torque: "40 Nm"
    },
    images: [
      "Royal Enfield Guerrilla 450.jpg"
    ]
  }
];

// Launches (shared)
window.LAUNCHES = [
  { id: "re-guerrilla-450", name: "Royal Enfield Guerrilla 450", launchDate: "2025-10-15T00:00:00", expectedPrice: "₹2.60 Lakh", img: "Royal Enfield Guerrilla 450.jpg", category: "Bikes" },
  { id: "yamaha-mt03-2025", name: "Yamaha MT-03 2025", launchDate: "2025-12-20T00:00:00", expectedPrice: "₹3.40 Lakh", img: "Yamaha MT 03 2025.jpg", category: "Bikes" },
  { id: "ktm-duke-490", name: "KTM Duke 490", launchDate: "2026-02-10T00:00:00", expectedPrice: "₹3.80 Lakh", img: "KTM Duke 200.jpg", category: "Bikes" },
  { id: "tvs-iqube-st", name: "TVS iQube ST", launchDate: "2025-07-01T00:00:00", expectedPrice: "₹1.20 Lakh", img: "TVS iQube.jpg", category: "EV" }
];
