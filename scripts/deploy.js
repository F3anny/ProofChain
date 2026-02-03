const hre = require("hardhat");

async function main() {
  console.log("Deploying ProofChain contract...");

  const ProofChain = await hre.ethers.getContractFactory("ProofChain");
  const proofChain = await ProofChain.deploy();

  await proofChain.waitForDeployment();

  const address = await proofChain.getAddress();

  console.log("ProofChain deployed to:", address);

  // Optional: Verify on scanner if not local
  // if (network.name !== "hardhat" && network.name !== "localhost") { ... }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
