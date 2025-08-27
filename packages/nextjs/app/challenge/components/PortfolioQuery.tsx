import { useState } from "react";
import RadioOption from "./RadioInput/RadioOption";

export type ReadMethod = "batched" | "individual";

interface PortfolioQueryProps {
  onSubmit: (address: string, method: ReadMethod) => void;
  isLoading: boolean;
}

function PortfolioQuery({ onSubmit, isLoading }: PortfolioQueryProps) {
  const [address, setAddress] = useState<string>("");
  const [readMethod, setReadMethod] = useState<ReadMethod>("batched");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (address.trim()) {
      onSubmit(address.trim(), readMethod);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 p-6 bg-white rounded-lg shadow-md">
      <div className="mb-4">
        <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
          Wallet Address *
        </label>
        <input
          id="address"
          type="text"
          value={address}
          onChange={e => setAddress(e.target.value)}
          placeholder="0x..."
          required
          className="w-full px-3 text-white py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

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
        disabled={!address.trim() || isLoading}
        className="w-full px-4 py-2 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? "Loading Portfolio..." : "Load Portfolio"}
      </button>
    </form>
  );
}

export default PortfolioQuery;
