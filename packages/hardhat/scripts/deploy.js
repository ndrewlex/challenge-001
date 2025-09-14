const hre = require("hardhat");
const fs = require("fs");
const path = require("path");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with:", deployer.address);

  const MockToken = await hre.ethers.getContractFactory("MockToken");

  // Deploy 3 tokens
  const usdc = await MockToken.deploy(
    "USD Coin",
    "USDC",
    hre.ethers.utils.parseUnits("1000000", 6) // 1M USDC with 6 decimals
  );
  const weth = await MockToken.deploy(
    "Wrapped Ether",
    "WETH",
    hre.ethers.utils.parseEther("1000000") // 1M WETH (18 decimals)
  );
  const arb = await MockToken.deploy(
    "Arbitrum Token",
    "ARB",
    hre.ethers.utils.parseEther("500000") // 500k ARB
  );

  await usdc.deployed();
  await weth.deployed();
  await arb.deployed();

  console.log("USDC deployed at:", usdc.address);
  console.log("WETH deployed at:", weth.address);
  console.log("ARB deployed at:", arb.address);

  // Save addresses to deployed.json
  const deployed = {
    usdc: usdc.address,
    weth: weth.address,
    arb: arb.address,
  };

  const filePath = path.join(__dirname, "../../../data", "tokens.json");
  fs.writeFileSync(filePath, JSON.stringify(deployed, null, 2));

  console.log(`\n✅ Saved deployed addresses to ${filePath}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
