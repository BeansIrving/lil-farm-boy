import { earlyLeafNode, farmerLeafNode, wlLeafNode, mintData } from './lfbData'
import { generateRootHash } from './generateRootHash'
import { ethers } from 'hardhat'
require('dotenv').config()

const LIL_FARM_BOY = '0x62aa2f02f11f8120d771e8e628e997d5c2c6cd51' ?? ''

export async function merkleRootSetup() {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoyV3', LIL_FARM_BOY)

  console.info('Setting up merkle root...')
  await lilFarmBoy.setMerkleRoot(1, generateRootHash(farmerLeafNode))
  // await lilFarmBoy.setMerkleRoot(2, generateRootHash(earlyLeafNode))
  // await lilFarmBoy.setMerkleRoot(3, generateRootHash(wlLeafNode))
  console.info('Done!')
}
