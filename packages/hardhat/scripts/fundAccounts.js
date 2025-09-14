const hre = require("hardhat");
const deployed = require("../../../data/tokens.json");
const accountsConfig = require("../../../data/accounts.json");

async function getTokens() {
  const usdc = await hre.ethers.getContractAt("MockToken", deployed.usdc);
  const weth = await hre.ethers.getContractAt("MockToken", deployed.weth);
  const arb = await hre.ethers.getContractAt("MockToken", deployed.arb);
  return { usdc, weth, arb };
}

async function fundAccounts() {
  const [deployer] = await hre.ethers.getSigners();
  const { usdc, weth, arb } = await getTokens();

  for (const account of accountsConfig.accounts) {
    console.log(`\nFunding ${account}...`);
    await (await usdc.transfer(account, "1000000")).wait(); // 1,000,000 USDC (base units)
    await (
      await weth.transfer(account, hre.ethers.utils.parseEther("10"))
    ).wait(); // 10 WETH
    await (
      await arb.transfer(account, hre.ethers.utils.parseEther("1000"))
    ).wait(); // 1000 ARB
  }

  console.log("\n✅ Funding complete");
}

async function resetFundAccounts() {
  const [deployer] = await hre.ethers.getSigners();
  const { usdc, weth, arb } = await getTokens();

  for (const account of accountsConfig.accounts) {
    console.log(`\nResetting funds for ${account}...`);

    // Transfer all balances back to deployer
    const usdcBal = await usdc.balanceOf(account);
    if (usdcBal.gt(0))
      await (
        await usdc
          .connect(await hre.ethers.getSigner(account))
          .transfer(deployer.address, usdcBal)
      ).wait();

    const wethBal = await weth.balanceOf(account);
    if (wethBal.gt(0))
      await (
        await weth
          .connect(await hre.ethers.getSigner(account))
          .transfer(deployer.address, wethBal)
      ).wait();

    const arbBal = await arb.balanceOf(account);
    if (arbBal.gt(0))
      await (
        await arb
          .connect(await hre.ethers.getSigner(account))
          .transfer(deployer.address, arbBal)
      ).wait();
  }

  console.log("\n✅ Reset complete. Refunding accounts...");
  await fundAccounts();
}

async function main() {
  const task = process.argv[2]; // "fund" or "reset"

  if (task === "fund") {
    await fundAccounts();
  } else if (task === "reset") {
    await resetFundAccounts();
  } else {
    console.log(
      "Usage: npx hardhat run scripts/fundAccounts.js fund|reset --network localhost"
    );
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
