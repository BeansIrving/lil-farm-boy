import { ethers } from 'hardhat'

const POF = process.env.GOERLI_PROOF_OF_FUNDS ?? ''

async function main() {
  const pof = await ethers.getContractAt('ProofOfFund', POF)

  console.info('Trying to deposit...')
  await pof.depositNativeFund({
    value: ethers.utils.parseEther('0.001'),
  })
}

main()
