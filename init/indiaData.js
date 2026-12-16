// Demo property details are illustrative; the photos are real Unsplash images
// and are not represented as photos of the specific demo properties.
const sampleListings = [
  {
    title: "Lakeview Haveli Stay",
    description:
      "Demo stay inspired by Udaipur's lakeside heritage homes, with rooftop views over the old city and Lake Pichola.",
    image: {
      filename: "unsplash-photo-1566073771259-6a8506099945",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    },
    price: 8500,
    location: "Udaipur, Rajasthan",
    country: "India",
    category: "Iconic Cities",
  },
  {
    title: "Pink City Heritage Home",
    description:
      "Demo heritage-style stay in Jaipur, close to the old city's bazaars, palaces, and historic landmarks.",
    image: {
      filename: "unsplash-photo-1602088113235-229c19758e9f",
      url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?auto=format&fit=crop&w=1200&q=80",
    },
    price: 5800,
    location: "Jaipur, Rajasthan",
    country: "India",
    category: "Trending",
  },
  {
    title: "Himalayan Valley Cabin",
    description:
      "Demo mountain retreat near Manali, with pine forest walks, fresh-air mornings, and views of the surrounding peaks.",
    image: {
      filename: "unsplash-photo-1464822759023-fed622ff2c3b",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    },
    price: 4200,
    location: "Manali, Himachal Pradesh",
    country: "India",
    category: "Mountains",
  },
  {
    title: "Munnar Tea Garden Bungalow",
    description:
      "Demo countryside stay inspired by Kerala's tea country, surrounded by rolling green hills and cool mountain air.",
    image: {
      filename: "unsplash-photo-1521401830884-6c03c1c87ebb",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?auto=format&fit=crop&w=1200&q=80",
    },
    price: 6200,
    location: "Munnar, Kerala",
    country: "India",
    category: "Farms",
  },
  {
    title: "Alleppey Backwater Houseboat",
    description:
      "Demo houseboat stay on Kerala's backwaters, with a private deck for watching village life along the canals.",
    image: {
      filename: "unsplash-photo-1501785888041-af3ef285b470",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    },
    price: 7000,
    location: "Alappuzha, Kerala",
    country: "India",
    category: "Boats",
  },
  {
    title: "Goa Palm Beach Cottage",
    description:
      "Demo coastal cottage inspired by Goa's quieter beaches, with easy access to the sand, local cafés, and sunset walks.",
    image: {
      filename: "unsplash-photo-1602391833977-358a52198938",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938?auto=format&fit=crop&w=1200&q=80",
    },
    price: 5500,
    location: "South Goa, Goa",
    country: "India",
    category: "Rooms",
  },
  {
    title: "Thar Desert Glamping Tent",
    description:
      "Demo desert-camp experience near Jaisalmer, with open-sky evenings, dunes, and a taste of local Rajasthani culture.",
    image: {
      filename: "unsplash-photo-1504280390367-361c6d9f38f4",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80",
    },
    price: 3800,
    location: "Jaisalmer, Rajasthan",
    country: "India",
    category: "Camping",
  },
  {
    title: "Mumbai Skyline Apartment",
    description:
      "Demo city apartment in Mumbai, a convenient base for exploring the waterfront, galleries, markets, and restaurants.",
    image: {
      filename: "unsplash-photo-1622396481328-9b1b78cdd9fd",
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?auto=format&fit=crop&w=1200&q=80",
    },
    price: 7500,
    location: "Mumbai, Maharashtra",
    country: "India",
    category: "Iconic Cities",
  },
  {
    title: "Coorg Coffee Estate Cottage",
    description:
      "Demo cottage inspired by Coorg's coffee-growing hills, with shaded estate paths and a peaceful countryside setting.",
    image: {
      filename: "unsplash-photo-1520250497591-112f2f40a3f4",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
    },
    price: 5000,
    location: "Madikeri, Karnataka",
    country: "India",
    category: "Farms",
  },
  {
    title: "Pondicherry French Quarter Stay",
    description:
      "Demo guesthouse inspired by the French Quarter, with colorful streets, seaside promenades, and cafés nearby.",
    image: {
      filename: "unsplash-photo-1533619239233-6280475a633a",
      url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?auto=format&fit=crop&w=1200&q=80",
    },
    price: 4600,
    location: "Puducherry, India",
    country: "India",
    category: "Iconic Cities",
  },
  {
    title: "Rishikesh Riverside Retreat",
    description:
      "Demo riverside stay in Rishikesh, close to Ganga-side walks, yoga studios, and the foothills of the Himalayas.",
    image: {
      filename: "unsplash-photo-1571896349842-33c89424de2d",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
    },
    price: 6500,
    location: "Rishikesh, Uttarakhand",
    country: "India",
    category: "Amazing Pools",
  },
];

module.exports = { data: sampleListings };
