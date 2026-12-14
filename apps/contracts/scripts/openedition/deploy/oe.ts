import { ethers } from 'hardhat'
require('dotenv').config()

const LIL_FARM_BOY = process.env.GOERLI_LIL_FARM_BOY ?? ''

async function main() {
  const Openedition = await ethers.getContractFactory('Openedition')
  const openedition = await Openedition.deploy('TEST-OE', 'TOE', LIL_FARM_BOY)

  console.info('Deploying open edition...')
  await openedition.deployed()
  console.info('Done!')
}

main()
