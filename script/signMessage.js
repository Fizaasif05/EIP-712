require("dotenv").config();
const { ethers } = require("ethers");

async function main() {
    const provider = new ethers.JsonRpcProvider(
        process.env.SEPOLIA_RPC_URL
    );

    const wallet = new ethers.Wallet(
        process.env.PRIVATE_KEY,
        provider
    );

    const domain = {
        name: "MyDapp",
        version: "1",
        chainId: 11155111,
        verifyingContract: process.env.CONTRACT_ADDRESS
    };

    const types = {
        Message: [
            { name: "user", type: "address" },
            { name: "amount", type: "uint256" }
        ]
    };

    const value = {
        user: wallet.address,
        amount: 100
    };

    const signature = await wallet.signTypedData(
        domain,
        types,
        value
    );

    console.log("User:", wallet.address);
    console.log("Signature:", signature);
}

main().catch(console.error);