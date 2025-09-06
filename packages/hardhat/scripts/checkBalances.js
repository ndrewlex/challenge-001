const hre = require("hardhat");

async function main() {
  const accounts = [
    "0x3f1Eae7D46d88F08fc2F8ed27FCb2AB183EB2d0E",
    "0xDD09b55496EaA3cFAe23137ABDeA52a9a979B70e",
  ];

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

  for (const account of accounts) {
    console.log(`\nBalances for ${account}:`);
    console.log("USDC:", (await usdc.balanceOf(account)).toString());
    console.log("WETH:", (await weth.balanceOf(account)).toString());
    console.log("ARB: ", (await arb.balanceOf(account)).toString());
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
