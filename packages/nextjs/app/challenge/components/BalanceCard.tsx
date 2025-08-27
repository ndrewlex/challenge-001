// ETH Balance Card Component
"use client";

import { formatEther } from "viem";

interface EthBalanceCardProps {
  ethError: boolean;
  ethBalance: any;
  ethUsdValue: number;
  ethPrice: number;
}

export function EthBalanceCard({ ethError, ethBalance, ethUsdValue, ethPrice }: EthBalanceCardProps) {
  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-lg">Ethereum (ETH)</h3>
          <p className="text-sm text-gray-600">Native token</p>
        </div>
        <div className="text-right">
          {ethError ? (
            <p className="text-red-500 text-sm">Error loading</p>
          ) : (
            <>
              <p className="font-semibold text-lg">
                {ethBalance ? parseFloat(formatEther(ethBalance.value as bigint)).toFixed(6) : "0.000000"} ETH
              </p>
              <p className="text-sm font-semibold text-green-600">${ethUsdValue.toFixed(2)} USD</p>
              <p className="text-xs text-gray-500">@ ${ethPrice?.toFixed(2) || "0.00"}/ETH</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// Token Balance Card Component
interface TokenBalanceCardProps {
  token: {
    key: string;
    symbol: string;
    address: string;
    balance: string;
    usdValue: number;
    error?: string;
    price?: number;
  };
  readMethod: string;
}

export function TokenBalanceCard({ token, readMethod }: TokenBalanceCardProps) {
  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-semibold text-lg">{token.symbol}</h3>
          <p className="text-sm text-gray-600">{readMethod === "batched" ? "Batched read" : "Individual read"}</p>
          <p className="text-xs text-gray-400 font-mono mt-1">{token.address}</p>
        </div>
        <div className="text-right">
          {token.error ? (
            <div>
              <p className="text-red-500 text-sm">Error</p>
              <p className="text-xs text-red-400">{token.error}</p>
            </div>
          ) : (
            <>
              <p className="font-semibold text-lg">
                {parseFloat(token.balance).toFixed(6)} {token.symbol}
              </p>
              <p className="text-sm font-semibold text-green-600">${token.usdValue.toFixed(2)} USD</p>
              <p className="text-xs text-gray-500">
                @ ${token.price?.toFixed(2) || "0.00"}/{token.symbol}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
