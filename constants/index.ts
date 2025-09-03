export const PLACEHOLDER_IMAGE = "/assets/property-placeholder.jpg";

import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Villa Ocean Breeze",
    address: {
      state: "Seminyak",
      city: "Bali",
      country: "Indonesia"
    },
    rating: 4.89,
    category: ["Luxury Villa", "Pool", "Free Parking"],
    price: 3200,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-6"
    },
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    discount: "",
    description: "This luxurious villa offers breathtaking views and top-tier amenities.",
    reviews: [
      {
        name: "Jane Doe",
        avatar: "/images/user1.jpg",
        rating: 5,
        comment: "Absolutely stunning experience!"
      }
    ]
  }
  // Add more properties as needed
];
