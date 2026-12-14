import { farmerAllocation } from './lfbData'
import { ethers, upgrades } from 'hardhat'
require('dotenv').config()

const LIL_FARM_BOY = process.env.GOERLI_LIL_FARM_BOY ?? ''
const entries = Object.entries(farmerAllocation)

export async function farmerAllocationSetup() {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LIL_FARM_BOY)

  console.info('\nSetting up allocation')
  for (let index = 0; index < entries.length; index++) {
    await lilFarmBoy.setAllocation(entries[index][0], entries[index][1])
    console.info(entries[index][0], entries[index][1])
  }
  console.info('Done!')
}
