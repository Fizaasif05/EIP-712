require("dotenv").config();
const { ethers } = require("ethers");

async function main() {
    const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

    const contractABI = [
        "function verify((address user, uint256 amount) m, bytes sig) view returns (bool)"
    ];

    const contract = new ethers.Contract(
        process.env.CONTRACT_ADDRESS,
        contractABI,
        provider
    );

    const message = {
        user: "0xbbfB81177556a741eB2befAB7aF27EBF478E5eD8",
        amount: 100
    };

    const signature = "0x2b3e485e65280805d881f0080aa34a2cc663b1abaa70859fbaf122326dacd2c660aeb6b4b2e7f387b81d0df8ac8134c002cb5d2b6232de6c4b7db862e9cf8eac1c";

    const result = await contract.verify(message, signature);
    console.log("Verified:", result);
}

main().catch(console.error);