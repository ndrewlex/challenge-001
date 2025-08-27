import { useQuery } from "@tanstack/react-query";
import { TOKENS } from "../const/tokens";
import type { PriceMap } from "../types/tokens";

function usePrices() {
  return useQuery({
    queryKey: ["prices"],
    queryFn: async (): Promise<PriceMap> => {
      const ids = [...new Set(Object.values(TOKENS).map(t => t.coingeckoId))].join(",");
      const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`);

      if (!response.ok) {
        throw new Error("Failed to fetch prices");
      }

      const data: Record<string, { usd: number }> = await response.json();

      const priceMap: PriceMap = {};
      Object.entries(TOKENS).forEach(([key, token]) => {
        priceMap[key] = data[token.coingeckoId]?.usd || 0;
      });
      priceMap.ETH = data.ethereum?.usd || 0;

      return priceMap;
    },
    staleTime: 30000, // 30 seconds
    refetchInterval: 60000, // 1 minute
  });
}

export default usePrices;
