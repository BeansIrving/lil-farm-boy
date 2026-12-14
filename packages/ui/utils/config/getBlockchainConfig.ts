import { BlockchainNetwork, ChainIds } from './networks'
export interface BlockchainConfig {
  network: BlockchainNetwork
  chainId: number
  rpcUrl: string
  wssUrl: string
  lfbAddress: string
}

export const config = {
  // Target Network
  NEXT_PUBLIC_BLOCKCHAIN: process.env
    .NEXT_PUBLIC_BLOCKCHAIN as BlockchainNetwork,

  // Alchemy
  NEXT_PUBLIC_ALCHEMY_API_KEY: process.env.NEXT_PUBLIC_ALCHEMY_API_KEY,
  NEXT_PUBLIC_ALCHEMY_HTTPS_URL: process.env.NEXT_PUBLIC_ALCHEMY_HTTPS_URL,
  NEXT_PUBLIC_ALCHEMY_WSS_URL: process.env.NEXT_PUBLIC_ALCHEMY_WSS_URL,

  // Lil Farm Boy
  NEXT_PUBLIC_LFB_NFT_CONTRACT_ADDRESS:
    process.env.NEXT_PUBLIC_LFB_NFT_CONTRACT_ADDRESS,
  NEXT_PUBLIC_PROOF_OF_FUNDS_CONTRACT_ADDRESS:
    process.env.NEXT_PUBLIC_PROOF_OF_FUNDS_CONTRACT_ADDRESS,
}

export const fallbackChain: BlockchainNetwork = config.NEXT_PUBLIC_BLOCKCHAIN
export const fallbackChainId: number = ChainIds?.[fallbackChain] ?? 5

export const targetChain = config.NEXT_PUBLIC_BLOCKCHAIN
export const targetChainId = ChainIds?.[targetChain] ?? fallbackChainId

const getBlockchainConfig = (): BlockchainConfig => {
  switch (config.NEXT_PUBLIC_BLOCKCHAIN) {
    case 'ethereum':
      return {
        network: 'ethereum',
        chainId: ChainIds.ethereum,
        rpcUrl: config.NEXT_PUBLIC_ALCHEMY_HTTPS_URL,
        wssUrl: config.NEXT_PUBLIC_ALCHEMY_WSS_URL,
        lfbAddress: config.NEXT_PUBLIC_LFB_NFT_CONTRACT_ADDRESS,
        pofAddress: config.NEXT_PUBLIC_PROOF_OF_FUNDS_CONTRACT_ADDRESS,
      } as BlockchainConfig

    case 'sepolia':
    default:
      return {
        network: 'sepolia',
        chainId: ChainIds.sepolia,
        rpcUrl: config.NEXT_PUBLIC_ALCHEMY_HTTPS_URL,
        wssUrl: config.NEXT_PUBLIC_ALCHEMY_WSS_URL,
        lfbAddress: config.NEXT_PUBLIC_LFB_NFT_CONTRACT_ADDRESS,
        pofAddress: config.NEXT_PUBLIC_PROOF_OF_FUNDS_CONTRACT_ADDRESS,
      } as BlockchainConfig
  }
}

export default getBlockchainConfig
