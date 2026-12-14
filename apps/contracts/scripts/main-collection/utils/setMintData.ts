import { ethers, upgrades } from 'hardhat'
import { mintData } from './lfbData'
require('dotenv').config()

const LFB = process.env.GOERLI_LIL_FARM_BOY ?? ''

export async function mintDataSetup() {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LFB)

  console.info('\nSetting up mint data...')
  for (let index = 0; index < 5; index++) {
    await lilFarmBoy.setMintPhaseData(
      index,
      mintData[index][0],
      mintData[index][1],
      mintData[index][2],
    )
  }
  console.info('Done!')
}
