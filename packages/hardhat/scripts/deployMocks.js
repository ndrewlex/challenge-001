const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with:", deployer.address);

  const MockToken = await hre.ethers.getContractFactory("MockToken");

  // Deploy 3 tokens
  const tokenA = await MockToken.deploy(
    "Token A",
    "TKA",
    hre.ethers.utils.parseEther("1000000") // 1M
  );
  await tokenA.deployed();
  console.log("Token A deployed at:", tokenA.address);

  const tokenB = await MockToken.deploy(
    "Token B",
    "TKB",
    hre.ethers.utils.parseEther("500000") // 500k
  );
  await tokenB.deployed();
  console.log("Token B deployed at:", tokenB.address);

  const tokenC = await MockToken.deploy(
    "Token C",
    "TKC",
    hre.ethers.utils.parseEther("250000") // 250k
  );
  await tokenC.deployed();
  console.log("Token C deployed at:", tokenC.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
