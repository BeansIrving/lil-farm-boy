'use client'
import '@rainbow-me/rainbowkit/styles.css'

import {
  getDefaultWallets,
  RainbowKitProvider,
  lightTheme,
} from '@rainbow-me/rainbowkit'
import { configureChains, createClient, WagmiConfig } from 'wagmi'
import { mainnet, polygon, sepolia } from 'wagmi/chains'
import { alchemyProvider } from 'wagmi/providers/alchemy'
import { publicProvider } from 'wagmi/providers/public'
// import { WalletConnectConnector } from 'wagmi/connectors/walletConnect'

interface RainbowProviderProps {
  children: React.ReactNode
}

const RainbowProvider = ({ children }: RainbowProviderProps) => {
  const { chains, provider } = configureChains(
    [process.env.NODE_ENV === 'development' ? sepolia : mainnet, polygon],
    [
      alchemyProvider({
        apiKey: process.env.NEXT_PUBLIC_ALCHEMY_API_KEY ?? '',
      }),
      publicProvider(),
    ],
  )

  const { connectors } = getDefaultWallets({
    appName: 'Cotlin AI',
    chains,
  })

  const wagmiClient = createClient({
    autoConnect: true,
    connectors,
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
