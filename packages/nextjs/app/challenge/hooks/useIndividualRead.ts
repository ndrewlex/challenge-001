import { erc20Abi } from "viem";
import { useReadContract } from "wagmi";
import { TOKENS } from "../const/tokens";

function useIndividualReads(address: `0x${string}`, enabled: boolean) {
  const usdcRead = useReadContract({
    address: TOKENS.USDC.address,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [address],
    query: { enabled },
  });

  const wethRead = useReadContract({
    address: TOKENS.WETH.address,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [address],
    query: { enabled },
  });

  const arbRead = useReadContract({
    address: TOKENS.ARB.address,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: [address],
  });

  return {
    usdcRead,
    wethRead,
    arbRead,
    isLoading: usdcRead.isLoading || wethRead.isLoading || arbRead.isLoading,
  };
}

export default useIndividualReads;
