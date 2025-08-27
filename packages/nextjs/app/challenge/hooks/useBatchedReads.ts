import { erc20Abi } from "viem";
import { TOKENS } from "../const/tokens";
import { useReadContracts } from "wagmi";

function useBatchedReads(address: `0x${string}`, enabled: boolean) {
  const contracts = Object.entries(TOKENS).map(([_, token]) => ({
    address: token.address,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [address],
  }));

  return useReadContracts({
    contracts,
    query: { enabled },
  });
}

export default useBatchedReads;
