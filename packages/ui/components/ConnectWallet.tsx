'use client'

import { Button } from 'ui/components'
import { useAccount, useConnect } from 'wagmi'
import { sepolia, mainnet } from 'wagmi/chains'
import { MetaMaskConnector } from 'wagmi/connectors/metaMask'
import shortenAddress from 'ui/utils/helpers/shortenAddress'
import { useEffect, useState } from 'react'

interface ConnectWalletProps {
  isLoading?: boolean
}

const ConnectWallet = ({ isLoading }: ConnectWalletProps) => {
  const { connector: activeConnector, isConnected, address } = useAccount()
  const { connect } = useConnect({
    chainId:
      process.env.NEXT_PUBLIC_ENV === 'development' ? sepolia.id : mainnet.id,
  })

  const [connector, setConnector] = useState<MetaMaskConnector>()

  const handleConnectWallet = () => {
    connect({ connector })
  }

  useEffect(() => {
    setConnector(new MetaMaskConnector())
  }, [])

  return (
    <>
      {isConnected && activeConnector ? (
        <Button variant="forest" disabled={true} isLoading={isLoading}>
          {shortenAddress(address?.toString() ?? '')}
        </Button>
      ) : (
        <Button
          variant="orange"
          onClick={handleConnectWallet}
          isLoading={isLoading}
        >
          Connect Wallet
        </Button>
      )}
    </>
  )
}

export default ConnectWallet
