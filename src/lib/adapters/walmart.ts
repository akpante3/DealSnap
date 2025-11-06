import { Adapter, Offer } from "@/lib/types";
import { randomDelay, shouldFail } from "@/lib/utils/delay";

const mockData: Offer[] = [
  {
    store: "Walmart",
    title: "Sony PlayStation 5 Controller - White",
    price: 67.99,
    currency: "USD",
    url: "https://walmart.com/ps5-white-controller",
    availability: "in_stock",
  },
  {
    store: "Walmart",
    title: "New Balance 574 Running Shoes",
    price: 79.99,
    currency: "USD",
    url: "https://walmart.com/new-balance-574",
    availability: "in_stock",
  },
  {
    store: "Walmart",
    title: "Atomic Habits by James Clear",
    price: 16.99,
    currency: "USD",
    url: "https://walmart.com/atomic-habits",
    availability: "in_stock",
  },
  {
    store: "Walmart",
    title: "LG 55\" 4K OLED TV",
    price: 1299.99,
    currency: "USD",
    url: "https://walmart.com/lg-oled",
    availability: "preorder",
  },
];

export const walmartAdapter: Adapter = async ({ query, category, urlDomainHint }) => {
  await randomDelay();
  
  if (shouldFail(0.05)) {
    throw new Error("Walmart: Connection timeout");
  }

  let results = [...mockData];

  if (query) {
    const searchTerms = query.toLowerCase().split(" ");
    results = results.filter((offer) =>
      searchTerms.some((term) => offer.title.toLowerCase().includes(term))
    );
  }

  if (category && category !== "All") {
    const categoryKeywords: Record<string, string[]> = {
      Electronics: ["controller", "tv", "lg", "oled", "playstation"],
      Fashion: ["shoes", "balance", "running"],
      Books: ["book", "habits", "clear"],
      Games: ["playstation", "controller"],
      Home: ["tv", "lg", "oled"],
    };
    
    const keywords = categoryKeywords[category] || [];
    results = results.filter((offer) =>
      keywords.some((keyword) => offer.title.toLowerCase().includes(keyword))
    );
  }

  if (urlDomainHint?.includes("walmart")) {
    return results.slice(0, 4);
  }

  return results.slice(0, 2);
};
