import { ethers, upgrades } from 'hardhat'
import { mintData } from '../utils/lfbData'
import { lfbData } from '../utils/lfbData'
import { generateRootHash } from '../utils/generateRootHash'
import {
  approvedAddressSetup,
  farmerAllocationSetup,
  merkleRootSetup,
  mintDataSetup,
  teamAddressSetup,
} from '../utils/setLfbData'

async function main() {
  const LilFarmBoy = await ethers.getContractFactory('LilFarmBoyV2')
  const lilFarmBoy = await upgrades.deployProxy(LilFarmBoy, [])

  console.info('\nDeploying Lil Farm Boy...')
  await lilFarmBoy.deployed()
  console.info('LFB deployed at address: ', lilFarmBoy.address)

  console.info('\nSetting Up General data...')
  await lilFarmBoy.setTreasury(lfbData.treasury)
  await lilFarmBoy.setBaseUri(lfbData.baseUri)
  console.info('Done!')

  // console.info('\nSetting Up farmer allocation...')
  // await farmerAllocationSetup(lilFarmBoy.address)
  // console.info('Done!')

  console.info('\nSetting up merkle root')
  await merkleRootSetup(lilFarmBoy.address)
  console.info('Done!')

  console.info('\nSetting up mint data...')
  await mintDataSetup(lilFarmBoy.address)
  console.info('Done!')

  console.info('\nSetting up team address...')
  await teamAddressSetup(lilFarmBoy.address)
  console.info('Done!')

  console.info('\nTurning on sale...')
  await lilFarmBoy.setSale()
  console.info('Done!')

  // console.info('\nSetting Up approved address...')
  // await approvedAddressSetup(lilFarmBoy.address)
  // console.info('Done!')
}

main()
