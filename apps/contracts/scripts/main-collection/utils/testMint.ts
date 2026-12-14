import { ethers } from 'hardhat'
import { wlLeafNode, whitelist } from './lfbData'
import { generateHexProof } from './generateRootHash'
require('dotenv').config()

const LFB = process.env.GOERLI_LIL_FARM_BOY ?? ''

async function main() {
  const [deployer] = await ethers.getSigners()
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LFB)

  console.info('Trying to mint...')
  await lilFarmBoy.mint(
    '5',
    generateHexProof(whitelist, wlLeafNode, deployer.address),
    {
      value: ethers.utils.parseEther('0.33'),
    },
  )
  console.info('Done!')
}

main()
