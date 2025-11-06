import { Offer, AdapterParams, Store } from "./types";
import { adapters, AdapterName } from "./adapters";

export const searchOffers = async (params: AdapterParams): Promise<{
  offers: Offer[];
  errors: string[];
}> => {
  const { selectedStores } = params;
  
  // Determine which adapters to use
  const storesToQuery = selectedStores && selectedStores.length > 0
    ? selectedStores
    : Object.keys(adapters);

  const errors: string[] = [];
  const allOffers: Offer[] = [];

  // Run all adapters in parallel
  const results = await Promise.allSettled(
    storesToQuery.map((store) => {
      const adapter = adapters[store as AdapterName];
      return adapter ? adapter(params) : Promise.resolve([]);
    })
  );

  results.forEach((result, index) => {
    if (result.status === "fulfilled") {
      allOffers.push(...result.value);
    } else {
      const storeName = storesToQuery[index];
      errors.push(`${storeName}: ${result.reason.message || "Unknown error"}`);
      console.error(`Error fetching from ${storeName}:`, result.reason);
    }
  });

  // Deduplicate by URL
  const uniqueOffers = Array.from(
    new Map(allOffers.map((offer) => [offer.url, offer])).values()
  );

  // Sort by price (ascending)
  const sortedOffers = uniqueOffers.sort((a, b) => a.price - b.price);

  // Return top 10
  return {
    offers: sortedOffers.slice(0, 10),
    errors,
  };
};
