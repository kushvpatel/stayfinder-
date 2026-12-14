// Plain data: add your own listings here!
export const LISTINGS = [
  { id: 1, title: "Beach House", image: "/images/beach-house.jpg", city: "Goa, India", type: "Beach", price: 120, rating: 4.9, reviews: 212, emoji: "🏖️", bg: "linear-gradient(135deg,#ffd29d,#ff8a65)", amenities: ["Wi-Fi", "Kitchen", "Beach access"], desc: "Steps from the sand with a sunny deck." },
  { id: 2, title: "Mountain Cabin", image: "/images/mountain-cabin.jpg", city: "Manali, India", type: "Cabins", price: 85, rating: 4.8, reviews: 164, emoji: "🏔️", bg: "linear-gradient(135deg,#a1c4fd,#5b86e5)", amenities: ["Fireplace", "Kitchen", "Parking"], desc: "Cozy wooden cabin with a fireplace." },
  { id: 3, title: "City Loft", image: "/images/city-loft.jpg", city: "Mumbai, India", type: "City", price: 140, rating: 4.7, reviews: 301, emoji: "🌆", bg: "linear-gradient(135deg,#cfd9df,#8e9eab)", amenities: ["Wi-Fi", "Workspace", "Gym"], desc: "Modern loft in the middle of everything." },
  { id: 4, title: "Lake Cottage", image: "/images/lake-cottage.jpg", city: "Udaipur, India", type: "Lakeside", price: 95, rating: 4.9, reviews: 187, emoji: "🛶", bg: "linear-gradient(135deg,#84fab0,#26a69a)", amenities: ["Wi-Fi", "Kayaks", "Breakfast"], desc: "Wake up to calm lake views." },
  { id: 5, title: "Desert Camp", image: "/images/desert-camp.jpg", city: "Jaisalmer, India", type: "Unique", price: 70, rating: 4.6, reviews: 98, emoji: "🏜️", bg: "linear-gradient(135deg,#f6d365,#fda085)", amenities: ["Breakfast", "Stargazing", "Parking"], desc: "Stargazing from a luxury tent." },
  { id: 6, title: "Treehouse", image: "/images/treehouse.jpg", city: "Wayanad, India", type: "Unique", price: 110, rating: 4.9, reviews: 143, emoji: "🌳", bg: "linear-gradient(135deg,#d4fc79,#43a047)", amenities: ["Wi-Fi", "Breakfast", "Hiking trails"], desc: "Sleep among the treetops." },
  { id: 7, title: "Heritage Haveli", image: "/images/heritage-haveli.jpg", city: "Jaipur, India", type: "City", price: 160, rating: 4.8, reviews: 256, emoji: "🏰", bg: "linear-gradient(135deg,#fbc2eb,#e57399)", amenities: ["Wi-Fi", "Breakfast", "Pool"], desc: "Royal courtyard stay with breakfast." },
  { id: 8, title: "Seaside Villa", image: "/images/seaside-villa.jpg", city: "Kochi, India", type: "Beach", price: 180, rating: 4.7, reviews: 119, emoji: "🌴", bg: "linear-gradient(135deg,#89f7fe,#0288d1)", amenities: ["Pool", "Wi-Fi", "Beach access", "Kitchen"], desc: "Private pool and ocean breeze." },
];

export const TYPES = ["All", "Beach", "Cabins", "City", "Lakeside", "Unique"];
export const AMENITIES = ["Any amenity", ...new Set(LISTINGS.flatMap((l) => l.amenities))].sort((a, b) => (a === "Any amenity" ? -1 : a.localeCompare(b)));

// Value index: rating points per $100 of nightly price (higher = better value).
export const valueScore = (l) => +((l.rating / l.price) * 100).toFixed(1);
