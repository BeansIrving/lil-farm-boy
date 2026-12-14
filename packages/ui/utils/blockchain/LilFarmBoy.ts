import { BigNumber, providers, Signer } from 'ethers'

import Contract from './Contract'
import { LilFarmBoyABI } from 'ui/utils/blockchain/abi'

interface LilFarmBoyProps {
  maxSupply: BigNumber
  burned: BigNumber
  treasury: string
  sale: boolean
  baseUri: string
}

interface MintPhaseDataProps {
  price: BigNumber
  maxSupply: BigNumber
  maxWallet: BigNumber
  totalMinted: BigNumber
  phaseEnd: BigNumber
  merkleRoot: string
}

interface UserDataProps {
  farmerPhaseAllocation: BigNumber
  farmerPhaseMinted: boolean
  earlyPhaseMinted: boolean
  totalBurned: BigNumber
}

class LilFarmBoy extends Contract {
  constructor(address: string, signerOrProvider: Signer | providers.Provider) {
    super(address, LilFarmBoyABI, signerOrProvider)
  }

  async publicMint(_qty: number, valueObject: Object) {
    return this.callFunction<
      [typeof _qty,  typeof valueObject]
    >('publicMint', _qty, valueObject)
  }

  async whitelistMint(_qty: number, _merkleProof: string[], valueObject: Object) {
    return this.callFunction<
      [typeof _qty, typeof _merkleProof, typeof valueObject]
    >('whitelistMint', _qty, _merkleProof, valueObject)
  }

  async mintOG(_merkleProof: string[], _qty: number, valueObject: Object) {
    return this.callFunction<[typeof _merkleProof, typeof _qty, typeof valueObject]>(
      'mintOG',
      _merkleProof,
      _qty,
      valueObject,
    )
  }

  async mintTeam(_qty: number) {
    return this.callFunction<[typeof _qty]>('mintTeam', _qty)
  }

  // Views
  async lilFarmBoy() {
    return this.callFunction<[], LilFarmBoyProps>('lilFarmBoy')
  }

  async currMintPhase() {
    return this.callFunction<[], number>('currMintPhase')
  }

  async mintPhaseData(currMintPhase: number) {
    return this.callFunction<[typeof currMintPhase], MintPhaseDataProps>(
      'mintPhaseData',
      currMintPhase,
    )
  }

  async userData(address: string) {
    return this.callFunction<[typeof address], UserDataProps>(
      'userData',
      address,
    )
  }

  async tokensOfOwner(address: string) {
    return this.callFunction<[typeof address], BigNumber[]>(
      'tokensOfOwner',
      address,
    )
  }

  async batchTokenURI(tokenIds: number[]) {
    return this.callFunction<[typeof tokenIds], string[]>(
      'batchTokenURI',
      tokenIds,
    )
  }

  async viewUserMintCount(address: string, currPhase: number) {
    return this.callFunction<[typeof address, typeof currPhase], BigNumber>(
      'viewUserMintCount',
      address,
      currPhase,
    )
  }

  async totalSupply() {
    return this.callFunction<[], BigNumber>('totalSupply')
  }

  async isPromo() {
    return this.callFunction<[], boolean>('isPromo')
  }
}

export default LilFarmBoy
