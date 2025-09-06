const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Funding accounts from:", deployer.address);

  const usdc = await hre.ethers.getContractAt(
    "MockToken",
    "0x408Da76E87511429485C32E4Ad647DD14823Fdc4"
  );
  const weth = await hre.ethers.getContractAt(
    "MockToken",
    "0xDB2D15a3EB70C347E0D2C2c7861cAFb946baAb48"
  );
  const arb = await hre.ethers.getContractAt(
    "MockToken",
    "0xA39FFA43ebA037D67a0f4fe91956038ABA0CA386"
  );

  const recipient = "0xDD09b55496EaA3cFAe23137ABDeA52a9a979B70e";

  await (await usdc.transfer(recipient, "1000000000")).wait(); // 1,000 USDC (depends on decimals)
  await (
    await weth.transfer(recipient, hre.ethers.utils.parseEther("10"))
  ).wait(); // 10 WETH
  await (
    await arb.transfer(recipient, hre.ethers.utils.parseEther("1000"))
  ).wait(); // 1000 ARB

  console.log(`Funded ${recipient}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
