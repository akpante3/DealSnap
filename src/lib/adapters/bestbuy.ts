import { Adapter, Offer } from "@/lib/types";
import { randomDelay, shouldFail } from "@/lib/utils/delay";

const mockData: Offer[] = [
  {
    store: "BestBuy",
    title: "DualSense PS5 Controller - Midnight Black",
    price: 74.99,
    currency: "USD",
    url: "https://bestbuy.com/ps5-black-controller",
    availability: "in_stock",
  },
  {
    store: "BestBuy",
    title: "Apple AirPods Pro (2nd Gen)",
    price: 249.99,
    currency: "USD",
    url: "https://bestbuy.com/airpods-pro",
    availability: "in_stock",
  },
  {
    store: "BestBuy",
    title: "Sony WH-1000XM5 Headphones",
    price: 399.99,
    currency: "USD",
    url: "https://bestbuy.com/sony-headphones",
    availability: "in_stock",
  },
  {
    store: "BestBuy",
    title: "Samsung Galaxy S24 Ultra",
    price: 1199.99,
    currency: "USD",
    url: "https://bestbuy.com/galaxy-s24",
    availability: "in_stock",
  },
];

export const bestbuyAdapter: Adapter = async ({ query, category, urlDomainHint }) => {
  await randomDelay();
  
  if (shouldFail(0.08)) {
    throw new Error("BestBuy: Service unavailable");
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
      Electronics: ["controller", "airpods", "headphones", "sony", "samsung", "galaxy", "ps5"],
      Games: ["controller", "ps5", "dualsense"],
    };
    
    const keywords = categoryKeywords[category] || [];
    results = results.filter((offer) =>
      keywords.some((keyword) => offer.title.toLowerCase().includes(keyword))
    );
  }

  if (urlDomainHint?.includes("bestbuy")) {
    return results.slice(0, 4);
  }

  return results.slice(0, 2);
};
