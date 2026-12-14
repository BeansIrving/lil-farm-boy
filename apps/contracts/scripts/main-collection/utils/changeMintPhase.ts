import { ethers } from 'hardhat'

const LFB = '' // lfb address
const mintPhase = 1 // 0 team    1 farmer    2 early     3 farmer    4 public

async function main() {
  const lfb = await ethers.getContractAt('LilFarmBoy', LFB)

  console.info('\nSwitching Mint Phase to', mintPhase)
  await lfb.setCurrentMintPhase(mintPhase)
  console.info('Done!')
}

main()
