import { useEffect, useState } from 'react'
import { BigNumber, providers, Signer, ethers } from 'ethers'
import LilFarmBoy from 'ui/utils/blockchain/LilFarmBoy'
import getBlockchainConfig from 'ui/utils/config/getBlockchainConfig'
import getMerkleProof from 'utils/whitelist/getMerkleProof'
import { addresses, Phases } from 'utils/whitelist/lilFarmBoy'
import { addresses as ogFarmerAddresses } from 'utils/whitelist/ogFarmer'
import axios from 'axios'

interface LfbDataProps {
  maxSupply: number
  currSupply: number
  burned: number
  treasury: string
  sale: boolean
}

interface MintPhaseDataProps {
  price: number
  maxSupply: number
  maxWallet: number
  totalMinted: number
  phaseEnd: number
  merkleRoot: string
}

interface UserDataProps {
  farmerPhaseAllocation: number
  farmerPhaseMinted: boolean
  earlyPhaseMinted: boolean
  totalBurned: number
}

export interface MetadataProps {
  id: number
  image: string
  name: string
}

const determineMintPhase = (currMintPhase: number) => {
  switch (currMintPhase) {
    case 0:
      return Phases.TEAM
    case 1:
      return Phases.OG_FARMER
    case 2:
      return Phases.OG_LIL_PASS
    case 3:
      return Phases.WHITELIST
    case 4:
    default:
      return Phases.PUBLIC
  }
}

export const defaultPhases = {
  [Phases.OG_FARMER]: false,
  [Phases.OG_LIL_PASS]: false,
  [Phases.WHITELIST]: false,
}

const findVal = (obj: any, prop: string) => {
  prop = (prop + '').toLowerCase()
  for (var p in obj) {
    if (obj.hasOwnProperty(p) && prop == (p + '').toLowerCase()) {
      return obj[p]
    }
  }
}

export const getOgFarmerMintCount = (address: string) => {
  const amountToMint = findVal(ogFarmerAddresses, address) ?? 0
  return amountToMint
}

const useMint = (
  account: string,
  signerOrProvider: Signer | providers.Provider,
) => {
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errorMessage, setErrorMessage] = useState(null)
  const [currMintPhase, setCurrMintPhase] = useState(Phases.TEAM)
  const [lfbData, setLfbData] = useState<LfbDataProps>()
  const [userMintCount, setUserMintCount] = useState(0)
  const [mintPhaseData, setMintPhaseData] = useState<MintPhaseDataProps>()
  const [userData, setUserData] = useState<UserDataProps>()
  const [isPromo, setIsPromo] = useState(false)

  const mintPublic = async (mintCount: number) => {
    setIsLoading(true)
    setIsSuccess(false)
    setErrorMessage(null)

    try {
      const lfb = new LilFarmBoy(
        getBlockchainConfig().lfbAddress,
        signerOrProvider,
      )

      const salePrice = mintPhaseData?.price ?? 0
      const finalSalePrice = mintCount * salePrice

      const mintPrice = finalSalePrice?.toFixed(4) ?? 0
      const valueObject = {
        value: ethers.utils.parseEther(mintPrice.toString()),
      }
      const tx = await lfb.publicMint(mintCount, valueObject)

      await (tx as any).wait()

      setIsLoading(false)
      setIsSuccess(true)

      return true
    } catch (err: any) {
      console.error(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )
      setErrorMessage(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )

      setIsLoading(false)
      return false
    }
  }

  const mintWhitelist = async (mintCount: number) => {
    setIsLoading(true)
    setIsSuccess(false)
    setErrorMessage(null)

    try {
      const lfb = new LilFarmBoy(
        getBlockchainConfig().lfbAddress,
        signerOrProvider,
      )

      const merkleProof = getMerkleProof(account, currMintPhase)

      const salePrice = mintPhaseData?.price ?? 0
      const finalSalePrice = mintCount * salePrice

      const mintPrice = finalSalePrice?.toFixed(3) ?? 0
      const valueObject = {
        value: ethers.utils.parseEther(mintPrice.toString()),
      }
      const tx = await lfb.whitelistMint(mintCount, merkleProof, valueObject)

      await (tx as any).wait()

      setIsLoading(false)
      setIsSuccess(true)

      return true
    } catch (err: any) {
      console.error(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )
      setErrorMessage(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )

      setIsLoading(false)
      return false
    }
  }

  const mintOG = async () => {
    setIsLoading(true)
    setIsSuccess(false)
    setErrorMessage(null)

    try {
      const lfb = new LilFarmBoy(
        getBlockchainConfig().lfbAddress,
        signerOrProvider,
      )

      const merkleProof = getMerkleProof(account, currMintPhase)

      const valueObject = {
        value: ethers.utils.parseEther('0'),
      }

      let qty = 0
      if (currMintPhase === Phases.OG_FARMER) {
        qty = getOgFarmerMintCount(account)
      }

      const tx = await lfb.mintOG(merkleProof, qty, valueObject)

      await (tx as any).wait()

      setIsLoading(false)
      setIsSuccess(true)

      return true
    } catch (err: any) {
      console.error(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )
      setErrorMessage(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )

      setIsLoading(false)
      return false
    }
  }

  const mintTeam = async (mintCount: number) => {
    setIsLoading(true)
    setIsSuccess(false)
    setErrorMessage(null)

    try {
      const lfb = new LilFarmBoy(
        getBlockchainConfig().lfbAddress,
        signerOrProvider,
      )

      const tx = await lfb.mintTeam(mintCount)

      await (tx as any).wait()

      setIsLoading(false)
      setIsSuccess(true)

      return true
    } catch (err: any) {
      console.error(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )
      setErrorMessage(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )

      setIsLoading(false)
      return false
    }
  }

  const checkWallet = async (address: string) => {
    try {
      const allowedPhases = {
        [Phases.OG_FARMER]:
          addresses[Phases.OG_FARMER].findIndex(
            item => address.toLowerCase() === item.toLowerCase(),
          ) >= 0,
        [Phases.OG_LIL_PASS]:
          addresses[Phases.OG_LIL_PASS].findIndex(
            item => address.toLowerCase() === item.toLowerCase(),
          ) >= 0,
        [Phases.WHITELIST]:
          addresses[Phases.WHITELIST].findIndex(
            item => address.toLowerCase() === item.toLowerCase(),
          ) >= 0,
      }

      return allowedPhases
    } catch (err: any) {
      console.error(
        'error',
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )
      setErrorMessage(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )

      setIsLoading(false)
      return defaultPhases
    }
  }

  const getUserTokens = async () => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const lfb = new LilFarmBoy(
        getBlockchainConfig().lfbAddress,
        signerOrProvider,
      )

      const rTokenIds = await lfb.tokensOfOwner(account)
      const cTokenIds = rTokenIds.map(id => id.toNumber())
      const jsonMetadata = await lfb.batchTokenURI(cTokenIds)

      const requests = jsonMetadata.map(meta => axios.get(meta))
      const images = Promise.all(requests)
        .then(responses => {
          const jsonObjects = responses.map(response => response.data)
          return jsonObjects
        })
        .catch(err => {
          console.error(
            'error',
            err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
          )
          setErrorMessage(
            err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
          )

          return []
        })

      setIsLoading(false)

      return images
    } catch (err: any) {
      console.error(
        'error',
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )
      setErrorMessage(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )

      setIsLoading(false)
      return []
    }
  }

  const getTokenIdImages = async (quantity: number) => {
    setIsLoading(true)
    setErrorMessage(null)

    try {
      const lfb = new LilFarmBoy(
        getBlockchainConfig().lfbAddress,
        signerOrProvider,
      )

      const rCurrMintPhase = await lfb.currMintPhase()
      const rUserMintCount = await lfb.viewUserMintCount(
        account,
        rCurrMintPhase,
      )

      let finalQuantity = quantity
      if (
        (rUserMintCount.toNumber() === mintPhaseData?.maxWallet ||
          rUserMintCount.toNumber() === 5) &&
          isPromo === true
      ) {
        finalQuantity = quantity + 1
      }

      const rTokenIds = await lfb.tokensOfOwner(account)
      const qTokenIds = rTokenIds.slice(-finalQuantity)
      const cTokenIds = qTokenIds.map(id => id.toNumber())
      const jsonMetadata = await lfb.batchTokenURI(cTokenIds)

      const requests = jsonMetadata.map(meta => axios.get(meta))
      const images = Promise.all(requests)
        .then(responses => {
          const jsonObjects = responses.map(response => response.data)
          return jsonObjects
        })
        .catch(err => {
          console.error(
            'error',
            err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
          )
          setErrorMessage(
            err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
          )

          return []
        })

      setIsLoading(false)

      return images
    } catch (err: any) {
      console.error(
        'error',
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )
      setErrorMessage(
        err?.reason ?? err?.message ?? err?.data?.message ?? err ?? '',
      )

      setIsLoading(false)
      return []
    }
  }

  // Views
  const getLilFarmBoyData = async () => {
    setIsLoading(true)

    try {
      const lfb = new LilFarmBoy(
        getBlockchainConfig().lfbAddress,
        signerOrProvider,
      )

      const rLfbData = await lfb.lilFarmBoy()
      const rTotalSupply = await lfb.totalSupply()
      const rCurrMintPhase = await lfb.currMintPhase()
      const rUserMintCount = await lfb.viewUserMintCount(
        account,
        rCurrMintPhase,
      )
      const rMintPhaseData = await lfb.mintPhaseData(rCurrMintPhase)
      const rUserData = await lfb.userData(account)
      const rIsPromo = await lfb.isPromo()

      setUserMintCount(rUserMintCount?.toNumber())
      setIsPromo(rIsPromo)

      const cLfbData = {
        maxSupply: rLfbData.maxSupply.toNumber(),
        currSupply: rTotalSupply.toNumber(),
        burned: rLfbData.burned.toNumber(),
        treasury: rLfbData.treasury,
        sale: rLfbData.sale,
      }

      const cMintPhaseData = {
        price:
          rMintPhaseData.price.div(BigNumber.from(10).pow(14)).toNumber() /
          10000,
        maxSupply: rMintPhaseData.maxSupply.toNumber(),
        maxWallet: rMintPhaseData.maxWallet.toNumber(),
        totalMinted: rMintPhaseData.totalMinted.toNumber(),
        phaseEnd: rMintPhaseData.phaseEnd.toNumber(),
        merkleRoot: rMintPhaseData.merkleRoot,
      }

      const cUserData = {
        farmerPhaseAllocation: rUserData.farmerPhaseAllocation.toNumber(), // For OG Farmer Allocation
        farmerPhaseMinted: rUserData.farmerPhaseMinted, // If OG Farmer has minted
        earlyPhaseMinted: rUserData.earlyPhaseMinted, // If OG Lil Pass has minted
        totalBurned: rUserData.totalBurned.toNumber(),
      }

      setLfbData(cLfbData)
      setMintPhaseData(cMintPhaseData)
      setUserData(cUserData)
      setUserMintCount(rUserMintCount?.toNumber())
      setCurrMintPhase(determineMintPhase(rCurrMintPhase))

      setIsLoading(false)
    } catch (err) {
      console.error(err ?? JSON.stringify(err) ?? '')
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (account && signerOrProvider && !lfbData) {
      getLilFarmBoyData()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account, signerOrProvider])

  return {
    // PeepShop
    mintPublic,
    mintWhitelist,
    mintOG,
    mintTeam,
    checkWallet,
    getTokenIdImages,
    getUserTokens,

    // Views
    isLoading,
    isSuccess,
    isPromo,
    errorMessage,
    currMintPhase,
    userData,
    mintPhaseData,
    userMintCount,
    lfbData,
  }
}

export default useMint
