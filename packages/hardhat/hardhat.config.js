require("@nomiclabs/hardhat-ethers");

module.exports = {
  solidity: "0.8.20",
  networks: {
    nitro: {
      url: "http://localhost:8547", // Nitro dev node RPC
      accounts: [
        // Use the private keys from supportedChains.ts
        "0xb6b15c8cb491557369f3c7d2c287b053eb229daa9c22138887752191c9520659",
        "0x64cf8b4376aca8e153f2aca74b7f5f59e19b8bbb2da594a98095729ba12a9f6c",
        "0x7a56d99de9eb0977d6dfab1f8465b2705a4c3ca9342ad4fc8cc97aa6f42056c4",
        "0xc011740e64cd1bcefb4b5b869ac1169f79e8524cd7c6d409b3fe5b7dfd92afa6",
        "0xf2e04103742c7623c6019ca2b7e4710c1bad9bde003383d29f92c6be026fa29c",
      ],
    },
  },
};
