"use client";

import { useState } from "react";
import { useBalance } from "wagmi";
import { formatEther } from "viem";
import { EthBalanceCard, TokenBalanceCard } from "./components/BalanceCard";
import { ReadMethod } from "./types/tokens";
import usePrices from "./hooks/usePrices";
import useTokenBalances from "./hooks/useTokenBalance";
import PortfolioQuery from "./components/PortfolioQuery";
import { NextPage } from "next";

const ChallengePage: NextPage = () => {
  const [walletAddress, setWalletAddress] = useState<`0x${string}` | null>(null);
  const [readMethod, setReadMethod] = useState<ReadMethod>("batched");

  const { data: prices = {}, isLoading: priceLoading, refetch: refetchPrices } = usePrices();

  // Get ETH balance
  const {
    data: ethBalance,
    isError: ethError,
    isLoading: ethLoading,
  } = useBalance({
    address: walletAddress || undefined,
    query: { enabled: !!walletAddress },
  });

  const {
    tokenBalances,
    isLoading: tokenLoading,
    batchMetrics,
    individualMetrics,
  } = useTokenBalances(walletAddress || "0x0", readMethod, prices);

  const handlePortfolioQuery = (address: string, method: ReadMethod) => {
    setWalletAddress(address as `0x${string}`);
    setReadMethod(method);
  };

  const isLoading = ethLoading || tokenLoading || priceLoading;
  const ethUsdValue = ethBalance ? parseFloat(formatEther(ethBalance.value)) * (prices.ETH || 0) : 0;
  const totalTokenUsdValue = tokenBalances.reduce((sum, token) => sum + token.usdValue, 0);
  const totalPortfolioValue = ethUsdValue + totalTokenUsdValue;

  return (
    <div className="w-full max-w-[90vw] p-0 lg:py-8 lg:px-4 mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-white">Portfolio Dashboard</h1>
      <div className="w-full flex lg:flex-row flex-col space-x-0 space-y-4 lg:space-y-0 lg:space-x-6">
        <div className="basis-auto lg:basis-[30%] lg:min-w-[300px]">
          <div className="mx-auto text-black">
            <PortfolioQuery onSubmit={handlePortfolioQuery} isLoading={isLoading} />
          </div>
        </div>

        <div className="grow lg:basis-[70%]">
          {!walletAddress ? (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">Enter a wallet address to view portfolio</p>
            </div>
          ) : isLoading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-24 bg-gray-200 rounded-lg"></div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Address and Total Value */}
              <div className="mb-6 p-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-sm font-medium opacity-80 mb-2">Wallet Address</h2>
                    <p className="font-mono text-sm break-all mb-4">{walletAddress}</p>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-lg font-medium opacity-80">Total Portfolio Value</h2>
                  <p className="text-4xl font-bold">
                    $
                    {totalPortfolioValue.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>
              </div>

              {(batchMetrics.duration || individualMetrics.duration) && (
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold mb-2 text-black">Performance Metrics</h3>
                  <div className="flex gap-4 text-sm">
                    {batchMetrics.duration && <div className="text-green-600">Batched: {batchMetrics.duration}ms</div>}
                    {individualMetrics.duration && (
                      <div className="text-blue-600">Individual: {individualMetrics.duration}ms</div>
                    )}
                    {batchMetrics.duration && individualMetrics.duration && (
                      <div className="font-semibold">
                        Speedup: {(individualMetrics.duration / batchMetrics.duration).toFixed(2)}x
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 text-black">
                <EthBalanceCard
                  ethError={ethError}
                  ethBalance={ethBalance}
                  ethUsdValue={ethUsdValue}
                  ethPrice={prices.ETH}
                />
                {tokenBalances.map(token => (
                  <TokenBalanceCard
                    key={token.key}
                    token={{ ...token, price: prices[token.key] }}
                    readMethod={readMethod}
                  />
                ))}
              </div>

              {/* Portfolio Breakdown */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg text-black">
                <h3 className="font-semibold mb-4">Portfolio Breakdown</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>ETH Value:</span>
                    <span className="font-semibold">${ethUsdValue.toFixed(2)}</span>
                  </div>
                  {tokenBalances.map(token => (
                    <div key={token.key} className="flex justify-between">
                      <span>{token.symbol} Value:</span>
                      <span className="font-semibold">${token.usdValue.toFixed(2)}</span>
                    </div>
                  ))}
                  <hr className="my-2" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Portfolio:</span>
                    <span>${totalPortfolioValue.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Performance Comparison */}
              <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4 text-black">
                <div className="p-4 bg-green-50 rounded-lg">
                  <h3 className="font-semibold text-green-800 mb-2">Batched Reads</h3>
                  {batchMetrics.duration && <span> Execution time: {batchMetrics.duration}ms</span>}
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-800 mb-2">Individual Reads</h3>
                  {individualMetrics.duration && <span> Execution time: {individualMetrics.duration}ms</span>}
                </div>
              </div>

              {/* Refresh Button */}
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => refetchPrices()}
                  disabled={priceLoading}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {priceLoading ? "Refreshing..." : "Refresh Prices & Data"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChallengePage;
