import TOKEN_TYPE from "../../../../../data/tokens.json";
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
    address: TOKEN_TYPE.usdc as `0x${string}`,
    decimals: 6,
    symbol: "USDC",
    coingeckoId: "usd-coin",
  },
  WETH: {
    address: TOKEN_TYPE.weth as `0x${string}`,
    decimals: 18,
    symbol: "WETH",
    coingeckoId: "ethereum",
  },
  ARB: {
    address: TOKEN_TYPE.arb as `0x${string}`,
    decimals: 18,
    symbol: "ARB",
    coingeckoId: "arbitrum",
  },
};
