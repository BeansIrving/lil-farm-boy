import { ethers } from 'hardhat'

async function main() {
  const RoboKitty = await ethers.getContractFactory('RoboKitty')
  const roboKitty = await RoboKitty.deploy()

  console.info('Deploying RoboKitty Token...')
  await roboKitty.deployed()
  console.info('RoboKitty deployed at address: ', roboKitty.address)
}

main()
