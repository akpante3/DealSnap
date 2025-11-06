export type Offer = {
  store: string;
  title: string;
  price: number;
  currency: string;
  url: string;
  availability?: "in_stock" | "out_of_stock" | "preorder";
  imageUrl?: string;
};

export type AdapterParams = {
  query?: string;
  urlDomainHint?: string;
  category?: string;
  selectedStores?: string[];
};

export type Adapter = (params: AdapterParams) => Promise<Offer[]>;

export const CATEGORIES = [
  "All",
  "Electronics",
  "Fashion",
  "Books",
  "Games",
  "Home",
] as const;

export const STORES = [
  "Amazon",
  "eBay",
  "Walmart",
  "BestBuy",
  "Jumia",
  "Konga",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type Store = (typeof STORES)[number];
