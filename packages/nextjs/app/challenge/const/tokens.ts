export interface TokenMeta {
  address: `0x${string}`;
  decimals: number;
  symbol: string;
  coingeckoId: string;
}

export type TokenMap = {
  [key: string]: TokenMeta;
};

// Constants
export const TOKENS: TokenMap = {
  USDC: {
    address: "0xaf88d065e77c8cC2239327C5EDb3A432268e5831",
    decimals: 6,
    symbol: "USDC",
    coingeckoId: "usd-coin",
  },
  WETH: {
    address: "0x82aF49447D8a07e3bd95BD0d56f35241523fBab1",
    decimals: 18,
    symbol: "WETH",
    coingeckoId: "ethereum",
  },
  ARB: {
    address: "0x912CE59144191C1204E64559FE8253a0e49E6548",
    decimals: 18,
    symbol: "ARB",
    coingeckoId: "arbitrum",
  },
};
