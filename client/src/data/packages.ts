export type PackagePlan = {
  name: string;
  category: string;
  tagline: string;
  price: string;
  duration: string;
  proposals: string;
  contacts: string;
  support: string;
  counselling: string;
  image: string;
  features: string[];
  popular?: boolean;
};

export const packages: PackagePlan[] = [
  {
    name: "Royal Match",
    category: "VIP Royal",
    tagline: "The Ultimate Matchmaking Experience",
    price: "CALL FOR SERVICE",
    duration: "180 Days",
    proposals: "1000",
    contacts: "Unlimited",
    support: "24/7 Dedicated",
    counselling: "Unlimited",
    image: "Royal.webp",
    features: [
      "Handpick Matches & Arrange Meetings",
      "Customized Profile Search",
      "Personalized Offline Service",
      "Unlimited Accept & Decline Proposals",
      "Personal matchmaking session",
      "Overseas matchmaking included",
    ],
  },
  {
    name: "Match Making",
    category: "Premium Match",
    tagline: "Premium Matchmaking Perfected",
    price: "৳64,995",
    duration: "360 Days",
    proposals: "600",
    contacts: "50",
    support: "Priority 24/7",
    counselling: "60",
    image: "Matchmaking.webp",
    features: [
      "Unlimited Accept & Decline Proposals",
      "Dedicated matchmaking consultant",
      "50 profile forward",
      "Overseas matchmaking included",
      "Unlimited profile search",
      "10 photo upload",
    ],
  },
  {
    name: "Diamond",
    category: "Best Value",
    tagline: "Elegant Matching",
    price: "৳19,995",
    duration: "360 Days",
    proposals: "500",
    contacts: "90",
    support: "Business Hours",
    counselling: "85",
    image: "Diamond.webp",
    popular: true,
    features: [
      "Unlimited profile search",
      "50 profile forward",
      "Dedicated support team",
      "Enhanced profile visibility",
      "Business hour support",
      "10 photo upload",
    ],
  },
  {
    name: "Pearl",
    category: "Smart Choice",
    tagline: "Reliable Matching",
    price: "৳14,995",
    duration: "180 Days",
    proposals: "400",
    contacts: "50",
    support: "Business Hours",
    counselling: "45",
    image: "Pearl.webp",
    features: [
      "Priority profile search",
      "50 profile forward",
      "Phone call support",
      "Improved profile ranking",
      "Business hour support",
      "10 photo upload",
    ],
  },
  {
    name: "Ruby",
    category: "Popular",
    tagline: "Passionate, Purposeful Matches",
    price: "৳8,995",
    duration: "120 Days",
    proposals: "300",
    contacts: "30",
    support: "Business Hours",
    counselling: "25",
    image: "Ruby.webp",
    features: [
      "Priority profile search",
      "50 profile forward",
      "Email, Chat support",
      "Improved profile ranking",
      "Business hour support",
      "10 photo upload",
    ],
  },
  {
    name: "Onyx",
    category: "Most Popular",
    tagline: "Bold & Sophisticated Matching",
    price: "৳5,995",
    duration: "60 Days",
    proposals: "150",
    contacts: "20",
    support: "Business Hours",
    counselling: "15",
    image: "Onyx.webp",
    features: [
      "Matching profile search",
      "20 profile forward",
      "Live chat support",
      "Profile shortlisting tool",
      "Basic match recommendations",
      "5 photo upload",
    ],
  },
  {
    name: "Coral",
    category: "Starter",
    tagline: "Beautiful Beginnings Await",
    price: "৳3,995",
    duration: "45 Days",
    proposals: "75",
    contacts: "10",
    support: "Business Hours",
    counselling: "7",
    image: "Coral.webp",
    features: [
      "Basic Profile search",
      "10 profile forward",
      "Email support",
      "Profile completion guide",
      "Basic match suggestions",
      "5 photo upload",
    ],
  },
];

export const packageTable = [
  [
    "Profile Search",
    "Unlimited",
    "Unlimited",
    "Unlimited",
    "Unlimited",
    "Unlimited",
    "Unlimited",
    "Unlimited",
  ],
  [
    "Membership",
    "45 Days",
    "60 Days",
    "120 Days",
    "180 Days",
    "360 Days",
    "360 Days",
    "180 Days",
  ],
  ["Photo Upload", "5", "5", "10", "10", "10", "10", "20"],
  ["Add to Favourite", "10", "20", "20", "30", "50", "50", "100"],
  ["Send Proposal", "75", "150", "300", "400", "500", "600", "1000"],
  ["View Contact Details", "10", "20", "30", "50", "90", "50", "Unlimited"],
];

export const serviceImage = (name: string) =>
  `https://bibahabd.com/storage/package/new/${name}`;
