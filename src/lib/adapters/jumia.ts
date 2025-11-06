import { Adapter, Offer } from "@/lib/types";
import { randomDelay, shouldFail } from "@/lib/utils/delay";

const mockData: Offer[] = [
  {
    store: "Jumia",
    title: "PlayStation 5 Controller - Standard White",
    price: 25999,
    currency: "NGN",
    url: "https://jumia.com.ng/ps5-controller",
    availability: "in_stock",
  },
  {
    store: "Jumia",
    title: "Nike Revolution Running Shoes",
    price: 18500,
    currency: "NGN",
    url: "https://jumia.com.ng/nike-revolution",
    availability: "in_stock",
  },
  {
    store: "Jumia",
    title: "Rich Dad Poor Dad - Robert Kiyosaki",
    price: 4500,
    currency: "NGN",
    url: "https://jumia.com.ng/rich-dad-poor-dad",
    availability: "in_stock",
  },
];

export const jumiaAdapter: Adapter = async ({ query, category, urlDomainHint }) => {
  await randomDelay();
  
  if (shouldFail(0.12)) {
    throw new Error("Jumia: Unable to connect");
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
      Electronics: ["controller", "playstation"],
      Fashion: ["shoes", "nike", "running"],
      Books: ["book", "dad", "kiyosaki"],
      Games: ["playstation", "controller"],
    };
    
    const keywords = categoryKeywords[category] || [];
    results = results.filter((offer) =>
      keywords.some((keyword) => offer.title.toLowerCase().includes(keyword))
    );
  }

  if (urlDomainHint?.includes("jumia")) {
    return results.slice(0, 3);
  }

  return results.slice(0, 2);
};
