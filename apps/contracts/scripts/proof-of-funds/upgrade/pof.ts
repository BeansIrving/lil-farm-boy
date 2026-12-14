import { ethers, upgrades } from 'hardhat'

require('dotenv').config()

const POF = process.env.GOERLI_PROOF_OF_FUNDS ?? ''

async function main() {
  const Pof = await ethers.getContractFactory('ProofOfFund')
  const pof = await upgrades.upgradeProxy(POF, Pof)

  console.info('Upgrading POF...')
  await pof.deployed()
  console.info('Done!')
}

main()
