import { ethers, upgrades } from 'hardhat'
import { signers, name, kyc, timeOfSign, roleAddress } from '../utils/pofData'

async function main() {
  const ProofOfFund = await ethers.getContractFactory('ProofOfFunds')
  const proofOfFund = await upgrades.deployProxy(ProofOfFund, [
    signers,
    name,
    kyc,
    timeOfSign,
  ])

  console.info('\nDeploying Proof of funds...')
  await proofOfFund.deployed()
  console.info('POF deployed at address:', proofOfFund.address)

  console.info('\nSetting Role Address...')
  for (let index = 0; index < roleAddress.length; index++) {
    await proofOfFund.setRoleAddress(index, roleAddress[index])
  }
  console.info('Done!')
}

main()
