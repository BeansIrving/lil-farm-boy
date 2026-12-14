import { WagmiConfig, createClient, configureChains } from 'wagmi'
import { alchemyProvider } from 'wagmi/providers/alchemy'
import { MetaMaskConnector } from 'wagmi/connectors/metaMask'
import { mainnet, sepolia } from 'wagmi/chains'
// import { WalletConnectConnector } from 'wagmi/connectors/walletConnect'

interface WagmiProviderProps {
  children: React.ReactNode
}

const WagmiProvider = ({ children }: WagmiProviderProps) => {
  const { chains, provider, webSocketProvider } = configureChains(
    [mainnet, sepolia],
    [
      alchemyProvider({
        apiKey: process.env.NEXT_PUBLIC_ALCHEMY_API_KEY ?? '',
      }),
    ],
  )

  const client = createClient({
    autoConnect: false,
    provider,
    webSocketProvider,
    connectors: [
      new MetaMaskConnector({ chains }),
      // new WalletConnectConnector({
      //   chains,
      //   options: {
      //     qrcode: true,
      //   },
      // }),
    ],
  })

  return <WagmiConfig client={client}>{children}</WagmiConfig>
}

export default WagmiProvider
