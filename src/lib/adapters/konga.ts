import { Adapter, Offer } from "@/lib/types";
import { randomDelay, shouldFail } from "@/lib/utils/delay";

const mockData: Offer[] = [
  {
    store: "Konga",
    title: "Sony DualSense PS5 Wireless Controller",
    price: 27500,
    currency: "NGN",
    url: "https://konga.com/ps5-dualsense",
    availability: "in_stock",
  },
  {
    store: "Konga",
    title: "Puma Running Shoes for Men",
    price: 16900,
    currency: "NGN",
    url: "https://konga.com/puma-shoes",
    availability: "in_stock",
  },
  {
    store: "Konga",
    title: "The 48 Laws of Power - Robert Greene",
    price: 5200,
    currency: "NGN",
    url: "https://konga.com/48-laws-power",
    availability: "in_stock",
  },
];

export const kongaAdapter: Adapter = async ({ query, category, urlDomainHint }) => {
  await randomDelay();
  
  if (shouldFail(0.1)) {
    throw new Error("Konga: Request failed");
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
      Electronics: ["controller", "ps5", "sony", "dualsense"],
      Fashion: ["shoes", "puma", "running"],
      Books: ["book", "laws", "power", "greene"],
      Games: ["ps5", "controller", "dualsense"],
    };
    
    const keywords = categoryKeywords[category] || [];
    results = results.filter((offer) =>
      keywords.some((keyword) => offer.title.toLowerCase().includes(keyword))
    );
  }

  if (urlDomainHint?.includes("konga")) {
    return results.slice(0, 3);
  }

  return results.slice(0, 2);
};
