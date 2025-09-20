import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const Registry = await ethers.getContractFactory("CarbonProjectRegistry");
  const registry = await Registry.deploy(deployer.address);
  await registry.deployed();
  console.log("Registry:", registry.address);

  const Token = await ethers.getContractFactory("BlueCarbonToken");
  const token = await Token.deploy(deployer.address, registry.address);
  await token.deployed();
  console.log("Token:", token.address);

  const Marketplace = await ethers.getContractFactory("Marketplace");
  const market = await Marketplace.deploy(deployer.address, token.address, deployer.address);
  await market.deployed();
  console.log("Marketplace:", market.address);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
