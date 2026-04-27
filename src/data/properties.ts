// Each property has exactly the fields a listing card and detail page need.
export type Property = {
  id: string;
  title: string;
  price: number;       // in USD
  city: string;
  state: string;
  beds: number;
  baths: number;
  sqft: number;
  type: "House" | "Apartment" | "Condo" | "Townhouse";
  description: string;
  imageUrl: string;
};

export const properties: Property[] = [
  {
    id: "1",
    title: "Modern Family Home in Austin",
    price: 485000,
    city: "Austin",
    state: "TX",
    beds: 4,
    baths: 3,
    sqft: 2400,
    type: "House",
    description:
      "Spacious open-plan home with granite countertops, hardwood floors, and a large backyard. Close to top-rated schools and major tech campuses.",
    imageUrl: "https://picsum.photos/seed/prop1/800/500",
  },
  {
    id: "2",
    title: "Downtown Studio Apartment",
    price: 875000,
    city: "New York",
    state: "NY",
    beds: 1,
    baths: 1,
    sqft: 620,
    type: "Apartment",
    description:
      "High-floor studio with floor-to-ceiling windows and sweeping city views. Building includes 24-hour doorman, rooftop terrace, and gym.",
    imageUrl: "https://picsum.photos/seed/prop2/800/500",
  },
  {
    id: "3",
    title: "Beachfront Condo in Miami",
    price: 620000,
    city: "Miami",
    state: "FL",
    beds: 2,
    baths: 2,
    sqft: 1150,
    type: "Condo",
    description:
      "Wake up to ocean views every morning. Fully renovated kitchen, private balcony, and direct beach access. Steps from South Beach nightlife.",
    imageUrl: "https://picsum.photos/seed/prop3/800/500",
  },
  {
    id: "4",
    title: "Craftsman Bungalow in Portland",
    price: 395000,
    city: "Portland",
    state: "OR",
    beds: 3,
    baths: 2,
    sqft: 1680,
    type: "House",
    description:
      "Original 1920s Craftsman details — exposed beams, built-in shelving, and a wraparound porch — updated with modern kitchen and bathrooms.",
    imageUrl: "https://picsum.photos/seed/prop4/800/500",
  },
  {
    id: "5",
    title: "Luxury Townhouse in Chicago",
    price: 540000,
    city: "Chicago",
    state: "IL",
    beds: 3,
    baths: 3,
    sqft: 2100,
    type: "Townhouse",
    description:
      "End-unit townhouse in Lincoln Park with a private rooftop deck, two-car garage, and chef's kitchen. Walking distance to the lake and CTA.",
    imageUrl: "https://picsum.photos/seed/prop5/800/500",
  },
  {
    id: "6",
    title: "Mountain View Retreat in Denver",
    price: 710000,
    city: "Denver",
    state: "CO",
    beds: 5,
    baths: 4,
    sqft: 3200,
    type: "House",
    description:
      "Stunning Rocky Mountain views from every room. Vaulted ceilings, a finished basement, and a hot tub on the back deck. Perfect for outdoor lovers.",
    imageUrl: "https://picsum.photos/seed/prop6/800/500",
  },
];
