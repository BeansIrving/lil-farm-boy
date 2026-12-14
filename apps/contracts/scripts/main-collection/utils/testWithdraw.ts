import { ethers } from 'hardhat'
require('dotenv').config()

const LFB = process.env.GOERLI_LIL_FARM_BOY ?? ''

async function main() {
  const lfb = await ethers.getContractAt('LilFarmBoy', LFB)

  console.info('\nWithdrawing...')
  await lfb.withdrawFunds()
  console.info('Done!')
}

main()
