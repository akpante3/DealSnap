import { Adapter, Offer } from "@/lib/types";
import { randomDelay, shouldFail } from "@/lib/utils/delay";

const mockData: Offer[] = [
  {
    store: "Amazon",
    title: "PlayStation 5 DualSense Wireless Controller",
    price: 69.99,
    currency: "USD",
    url: "https://amazon.com/ps5-controller",
    availability: "in_stock",
  },
  {
    store: "Amazon",
    title: "Men's Running Shoes - Nike Air Zoom Pegasus",
    price: 129.99,
    currency: "USD",
    url: "https://amazon.com/nike-running-shoes",
    availability: "in_stock",
  },
  {
    store: "Amazon",
    title: "The Midnight Library - Hardcover",
    price: 18.99,
    currency: "USD",
    url: "https://amazon.com/midnight-library",
    availability: "in_stock",
  },
  {
    store: "Amazon",
    title: "Xbox Wireless Controller - Carbon Black",
    price: 59.99,
    currency: "USD",
    url: "https://amazon.com/xbox-controller",
    availability: "in_stock",
  },
  {
    store: "Amazon",
    title: "Samsung 65\" 4K Smart TV",
    price: 799.99,
    currency: "USD",
    url: "https://amazon.com/samsung-tv",
    availability: "in_stock",
  },
];

export const amazonAdapter: Adapter = async ({ query, category, urlDomainHint }) => {
  await randomDelay();
  
  if (shouldFail()) {
    throw new Error("Amazon: Service temporarily unavailable");
  }

  let results = [...mockData];

  // Filter by query
  if (query) {
    const searchTerms = query.toLowerCase().split(" ");
    results = results.filter((offer) =>
      searchTerms.some((term) => offer.title.toLowerCase().includes(term))
    );
  }

  // Filter by category
  if (category && category !== "All") {
    const categoryKeywords: Record<string, string[]> = {
      Electronics: ["controller", "tv", "samsung", "playstation", "xbox"],
      Fashion: ["shoes", "nike", "running"],
      Books: ["book", "library", "hardcover"],
      Games: ["playstation", "xbox", "controller"],
    };
    
    const keywords = categoryKeywords[category] || [];
    results = results.filter((offer) =>
      keywords.some((keyword) => offer.title.toLowerCase().includes(keyword))
    );
  }

  // Prioritize if domain hint matches
  if (urlDomainHint?.includes("amazon")) {
    return results.slice(0, 4);
  }

  return results.slice(0, 3);
};
