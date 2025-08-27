import { formatUnits } from "viem";
import type { PriceMap, ReadMethod, TokenBalance } from "../types/tokens";
import useBatchedReads from "./useBatchedReads";
import useIndividualReads from "./useIndividualRead";
import usePerformanceTracking from "./usePerformanceTracking";
import { TOKENS } from "../const/tokens";

function useTokenBalances(
  address: `0x${string}`,
  readMethod: ReadMethod,
  prices: PriceMap,
): {
  tokenBalances: TokenBalance[];
  isLoading: boolean;
  batchMetrics: any;
  individualMetrics: any;
} {
  const batchPerformance = usePerformanceTracking();
  const individualPerformance = usePerformanceTracking();

  const batchData = useBatchedReads(address, readMethod === "batched");
  const individualData = useIndividualReads(address, readMethod === "individual");

  // Track batch performance
  if (readMethod === "batched" && batchData.isLoading && !batchPerformance.metrics.startTime) {
    batchPerformance.startTracking();
  }
  if (
    readMethod === "batched" &&
    !batchData.isLoading &&
    batchPerformance.metrics.startTime &&
    !batchPerformance.metrics.endTime
  ) {
    batchPerformance.endTracking();
  }

  // Track individual performance
  if (readMethod === "individual" && individualData.isLoading && !individualPerformance.metrics.startTime) {
    individualPerformance.startTracking();
  }
  if (
    readMethod === "individual" &&
    !individualData.isLoading &&
    individualPerformance.metrics.startTime &&
    !individualPerformance.metrics.endTime
  ) {
    individualPerformance.endTracking();
  }

  const getTokenBalances = (): TokenBalance[] => {
    if (readMethod === "batched" && batchData.data) {
      return Object.entries(TOKENS).map(([key, token], index) => {
        const result = batchData.data[index] as any;
        if (result?.status === "success") {
          const balance = formatUnits(result.result, token.decimals);
          return {
            key,
            ...token,
            balance,
            rawBalance: result.result.toString(),
            usdValue: parseFloat(balance) * (prices[key] || 0),
          };
        }
        return {
          key,
          ...token,
          balance: "0",
          rawBalance: "0",
          usdValue: 0,
          error: result?.error?.shortMessage,
        };
      });
    }

    if (readMethod === "individual") {
      const individualResults = [
        individualData.usdcRead.data,
        individualData.wethRead.data,
        individualData.arbRead.data,
      ];
      return Object.entries(TOKENS).map(([key, token], index) => {
        const result = individualResults[index];
        if (result) {
          const balance = formatUnits(result, token.decimals);
          return {
            key,
            ...token,
            balance,
            rawBalance: result.toString(),
            usdValue: parseFloat(balance) * (prices[key] || 0),
          };
        }
        return {
          key,
          ...token,
          balance: "0",
          rawBalance: "0",
          usdValue: 0,
        };
      });
    }

    return [];
  };

  return {
    tokenBalances: getTokenBalances(),
    isLoading: readMethod === "batched" ? batchData.isLoading : individualData.isLoading,
    batchMetrics: batchPerformance.metrics,
    individualMetrics: individualPerformance.metrics,
  };
}

export default useTokenBalances;
