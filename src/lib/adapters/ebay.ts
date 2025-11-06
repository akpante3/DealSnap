import { Adapter, Offer } from "@/lib/types";
import { randomDelay, shouldFail } from "@/lib/utils/delay";

const mockData: Offer[] = [
  {
    store: "eBay",
    title: "PS5 Controller - Cosmic Red Edition",
    price: 64.99,
    currency: "USD",
    url: "https://ebay.com/ps5-controller-red",
    availability: "in_stock",
  },
  {
    store: "eBay",
    title: "Adidas Ultraboost Running Shoes Men",
    price: 119.99,
    currency: "USD",
    url: "https://ebay.com/adidas-ultraboost",
    availability: "in_stock",
  },
  {
    store: "eBay",
    title: "Project Hail Mary - Andy Weir",
    price: 15.99,
    currency: "USD",
    url: "https://ebay.com/hail-mary",
    availability: "in_stock",
  },
  {
    store: "eBay",
    title: "Nintendo Switch Pro Controller",
    price: 54.99,
    currency: "USD",
    url: "https://ebay.com/switch-controller",
    availability: "in_stock",
  },
];

export const ebayAdapter: Adapter = async ({ query, category, urlDomainHint }) => {
  await randomDelay();
  
  if (shouldFail(0.15)) {
    throw new Error("eBay: Failed to fetch listings");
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
      Electronics: ["controller", "switch", "nintendo"],
      Fashion: ["shoes", "adidas", "ultraboost"],
      Books: ["book", "hail", "mary", "weir"],
      Games: ["ps5", "switch", "controller", "nintendo"],
    };
    
    const keywords = categoryKeywords[category] || [];
    results = results.filter((offer) =>
      keywords.some((keyword) => offer.title.toLowerCase().includes(keyword))
    );
  }

  if (urlDomainHint?.includes("ebay")) {
    return results.slice(0, 4);
  }

  return results.slice(0, 2);
};
