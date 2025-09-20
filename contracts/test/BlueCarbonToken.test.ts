import { expect } from "chai";
import { ethers } from "hardhat";

describe("BlueCarbonToken", () => {
  it("mints for project by verifier and retires", async () => {
    const [owner, verifier, user] = await ethers.getSigners();

    const Registry = await ethers.getContractFactory("CarbonProjectRegistry");
    const registry = await Registry.deploy(owner.address);
    await registry.waitForDeployment();

    await registry.connect(owner).setVerifier(verifier.address, true);

    const Token = await ethers.getContractFactory("BlueCarbonToken");
    const token = await Token.deploy(owner.address, await registry.getAddress());
    await token.waitForDeployment();

    await token.connect(verifier).mintForProject(user.address, 1, ethers.parseEther("10"), "ipfs://hash");

    expect(await token.balanceOf(user.address)).to.equal(ethers.parseEther("10"));

    await token.connect(user).retire(ethers.parseEther("3"), 1);
    expect(await token.balanceOf(user.address)).to.equal(ethers.parseEther("7"));
  });
});
