import { ethers } from 'hardhat'
import { teamAddress } from './lfbData'

const LIL_FARM_BOY = process.env.GOERLI_LIL_FARM_BOY ?? ''

export async function teamAddressSetup() {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LIL_FARM_BOY)

  console.info('Setting Team...')
  await lilFarmBoy.setTeamAddress(teamAddress, true)
  console.info('Done!')
}
