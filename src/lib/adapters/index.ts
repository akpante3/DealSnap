import { amazonAdapter } from "./amazon";
import { ebayAdapter } from "./ebay";
import { walmartAdapter } from "./walmart";
import { bestbuyAdapter } from "./bestbuy";
import { jumiaAdapter } from "./jumia";
import { kongaAdapter } from "./konga";

export const adapters = {
  Amazon: amazonAdapter,
  eBay: ebayAdapter,
  Walmart: walmartAdapter,
  BestBuy: bestbuyAdapter,
  Jumia: jumiaAdapter,
  Konga: kongaAdapter,
};

export type AdapterName = keyof typeof adapters;
