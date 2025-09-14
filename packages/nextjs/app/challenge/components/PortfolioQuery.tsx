import { useState } from "react";
import RadioOption from "./RadioInput/RadioOption";
import { useAccount } from "wagmi";

export type ReadMethod = "batched" | "individual";

interface PortfolioQueryProps {
  onSubmit: (address: string, method: ReadMethod) => void;
  isLoading: boolean;
}

function PortfolioQuery({ onSubmit, isLoading }: PortfolioQueryProps) {
  const [readMethod, setReadMethod] = useState<ReadMethod>("batched");

  const { address } = useAccount();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (address) {
      onSubmit(address, readMethod);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-6 bg-white rounded-lg shadow-md">
      <div className="mb-4 ">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Contract Read Method</h3>
        <div className="space-y-2 flex flex-col cursor-pointer">
          <RadioOption
            isChecked={readMethod === "batched"}
            value="batched"
            onChange={v => setReadMethod(v as ReadMethod)}
            label="Batched Reading"
          />
          <RadioOption
            isChecked={readMethod === "individual"}
            value="individual"
            onChange={v => setReadMethod(v as ReadMethod)}
            label="Individual Reading"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? "Loading Portfolio..." : "Load Portfolio"}
      </button>
    </form>
  );
}

export default PortfolioQuery;
