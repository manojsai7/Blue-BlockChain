import { expect } from "chai";
import { ethers } from "hardhat";

describe("Marketplace", () => {
  it("lists and buys tokens with fee", async () => {
    const [owner, verifier, seller, buyer] = await ethers.getSigners();

    const Registry = await ethers.getContractFactory("CarbonProjectRegistry");
    const registry = await Registry.deploy(owner.address);
    await registry.waitForDeployment();
    await registry.connect(owner).setVerifier(verifier.address, true);

    const Token = await ethers.getContractFactory("BlueCarbonToken");
    const token = await Token.deploy(owner.address, await registry.getAddress());
    await token.waitForDeployment();

    const Market = await ethers.getContractFactory("Marketplace");
    const market = await Market.deploy(owner.address, await token.getAddress(), owner.address);
    await market.waitForDeployment();

    // mint to seller
    await token.connect(verifier).mintForProject(seller.address, 1, ethers.parseEther("100"), "ipfs://hash");

    // approve market to move seller tokens on purchase
    await token.connect(seller).approve(await market.getAddress(), ethers.parseEther("100"));

    // list 50 tokens at price 1e15 wei each
    await market.connect(seller).list(1, ethers.parseEther("50"), 1_000_000_000_000_000n);

    // buy 10 tokens
    const total = 1_000_000_000_000_000n * 10n; // 0.01 ETH
    await market.connect(buyer).buy(1, ethers.parseEther("10"), { value: total });

    expect(await token.balanceOf(buyer.address)).to.equal(ethers.parseEther("10"));
  });
});
