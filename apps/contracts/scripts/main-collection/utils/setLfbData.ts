import { farmerAllocation, isTeamAddressAllowed } from './lfbData'
import {
  earlyLeafNode,
  farmerLeafNode,
  wlLeafNode,
  mintData,
  teamAddress,
} from './lfbData'
import { generateRootHash } from './generateRootHash'
import { ethers, upgrades } from 'hardhat'
require('dotenv').config()

//const LFB = process.env.GOERLI_LIL_FARM_BOY ?? ''
const entries = Object.entries(farmerAllocation)

export async function farmerAllocationSetup(LFB: string) {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LFB)

  for (let index = 0; index < entries.length; index++) {
    await lilFarmBoy.setAllocation(entries[index][0], entries[index][1])
    console.info(entries[index][0], entries[index][1])
  }
}

export async function mintDataSetup(LFB: string) {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LFB)

  for (let index = 0; index < 5; index++) {
    await lilFarmBoy.setMintPhaseData(
      index,
      mintData[index][0],
      mintData[index][1],
      mintData[index][2],
    )
  }
}

export async function merkleRootSetup(LFB: string) {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LFB)

  await lilFarmBoy.setMerkleRoot(1, generateRootHash(farmerLeafNode))
  await lilFarmBoy.setMerkleRoot(2, generateRootHash(earlyLeafNode))
  await lilFarmBoy.setMerkleRoot(3, generateRootHash(wlLeafNode))
}

export async function teamAddressSetup(LFB: string) {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LFB)

  await lilFarmBoy.setTeamAddress(teamAddress, isTeamAddressAllowed)
}

export async function approvedAddressSetup(LFB: string) {
  const lilFarmBoy = await ethers.getContractAt('LilFarmBoy', LFB)

  await lilFarmBoy.setApprovedAddress(teamAddress, [true, true])
}
