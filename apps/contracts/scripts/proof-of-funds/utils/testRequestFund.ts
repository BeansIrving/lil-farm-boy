import { ethers } from 'hardhat'
require('dotenv').config()
const POF = process.env.SEPOLIA_PROOF_OF_FUNDS ?? ''

async function main() {
  const pof = await ethers.getContractAt('ProofOfFunds', POF)

  console.info('Requesting funds...')
  await pof.requestFundWithdraw('eth', '10000000000000000', 0, 'test')
}

main()
