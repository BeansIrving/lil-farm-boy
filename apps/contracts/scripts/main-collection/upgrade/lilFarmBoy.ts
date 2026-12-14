import { ethers, upgrades } from 'hardhat'
import { merkleRootSetup } from '../utils/setMerkleRoot'
require('dotenv').config()

// Testnet : 0xB4b44a34EE58b275ABBf6f16a57baDDB4d5Eb876
// Mainnet : 0x62AA2f02F11F8120d771e8e628e997D5C2c6Cd51

const LIL_FARM_BOY = '0x62AA2f02F11F8120d771e8e628e997D5C2c6Cd51'

async function main() {
  const LilFarmBoyV3 = await ethers.getContractFactory('LilFarmBoyV3')
  const lilFarmBoy = await upgrades.upgradeProxy(LIL_FARM_BOY, LilFarmBoyV3)

  console.info('Upgrading LFB to V3...')
  await lilFarmBoy.deployed()
  console.info('Done!')

  console.info('\nSetting up farmer root hash...')
  await merkleRootSetup()
  console.info('Done!')
}

main()
