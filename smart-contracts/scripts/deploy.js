const { ethers } = require("hardhat")
const hre = require("hardhat") // Declare hre variable

async function main() {
  console.log("Deploying DecentralizedStorage contract...")

  // Get the contract factory
  const DecentralizedStorage = await ethers.getContractFactory("DecentralizedStorage")

  // Deploy the contract
  const decentralizedStorage = await DecentralizedStorage.deploy()

  await decentralizedStorage.deployed()

  console.log("DecentralizedStorage deployed to:", decentralizedStorage.address)
  console.log("Transaction hash:", decentralizedStorage.deployTransaction.hash)

  // Wait for a few confirmations
  console.log("Waiting for confirmations...")
  await decentralizedStorage.deployTransaction.wait(5)

  console.log("Contract deployed and confirmed!")

  // Save deployment info
  const deploymentInfo = {
    contractAddress: decentralizedStorage.address,
    network: hre.network.name,
    deployer: (await ethers.getSigners())[0].address,
    deploymentTime: new Date().toISOString(),
    transactionHash: decentralizedStorage.deployTransaction.hash,
  }

  console.log("Deployment Info:", JSON.stringify(deploymentInfo, null, 2))
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error)
    process.exit(1)
  })
