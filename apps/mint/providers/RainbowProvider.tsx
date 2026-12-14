import '@rainbow-me/rainbowkit/styles.css'

import {
  getDefaultWallets,
  RainbowKitProvider,
  lightTheme,
} from '@rainbow-me/rainbowkit'
import { configureChains, createClient, WagmiConfig } from 'wagmi'
import { mainnet, sepolia } from 'wagmi/chains'
import { alchemyProvider } from 'wagmi/providers/alchemy'
import { publicProvider } from 'wagmi/providers/public'

interface RainbowProviderProps {
  children: React.ReactNode
}

const chainPerEnv = process.env.NEXT_PUBLIC_ENV === "development" ? [sepolia] : [mainnet]

const RainbowProvider = ({ children }: RainbowProviderProps) => {
  const { chains, provider, webSocketProvider } = configureChains(
    chainPerEnv,
    [
      alchemyProvider({
        apiKey: process.env.NEXT_PUBLIC_ALCHEMY_API_KEY ?? '',
      }),
      publicProvider()
    ],
  )

  const { connectors } = getDefaultWallets({
    appName: 'Lil Farm Boy',
    chains,
  })

  const wagmiClient = createClient({
    autoConnect: true,
    connectors,
    webSocketProvider,
    provider,
  })

  return (
    <WagmiConfig client={wagmiClient}>
      <RainbowKitProvider
        chains={chains}
        theme={lightTheme({
          accentColor: '#fff',
          accentColorForeground: '#000',
          borderRadius: 'large',
          fontStack: 'system',
          overlayBlur: 'small',
        })}
      >
        {children}
      </RainbowKitProvider>
    </WagmiConfig>
  )
}

export default RainbowProvider
