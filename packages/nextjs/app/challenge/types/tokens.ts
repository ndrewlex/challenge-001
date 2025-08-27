export type ReadMethod = "batched" | "individual";

export interface TokenBalance {
  key: string;
  address: `0x${string}`;
  decimals: number;
  symbol: string;
  coingeckoId: string;
  balance: string;
  rawBalance: string;
  usdValue: number;
  error?: string;
}

export interface PriceMap {
  [key: string]: number;
}
