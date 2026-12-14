'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Disclosure } from '@headlessui/react'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import ProfileSVG from 'public/assets/svg/profile.svg'
import { useAccount } from 'wagmi'
import useMount from 'hooks/useMount'
import { useUserStore } from 'store/useUserStore'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { login } from 'lib/mutations/auth/login'
import { setCookie } from 'cookies-next'

const Navbar = () => {
  const { deleteUser, setUser, user } = useUserStore(state => state)
  const queryClient = useQueryClient()

  const { mutate: loginUser } = useMutation({
    mutationFn: ({ walletAddress }: { walletAddress: string }) =>
      login({ walletAddress }),
    onSuccess(data) {
      setUser(data)
      localStorage.setItem('token', data.token as string)
      queryClient.invalidateQueries(['profile'])
    },
  })

  const { isConnected, address } = useAccount({
    async onConnect({ address: walletAddress, isReconnected }) {
      loginUser({ walletAddress: String(walletAddress) })
      setCookie('walletAddress', walletAddress)
    },
    onDisconnect() {
      deleteUser()
      localStorage.clear()
    },
  })

  const { hasMounted } = useMount()

  if (!hasMounted) return null

  return (
    <div className="mt-4 mb-4 font-bold font-roundo">
      {isConnected ? (
        <>
          <div className="flex flex-wrap items-center justify-start w-full gap-2 md:justify-end md:gap-4">
            <ConnectButton showBalance={false} chainStatus="none" />
            <div className="">
              <span className="px-3 py-2 mx-2 text-center text-white rounded-xl bg-lil-orange">
                {user.innoPoints ? user.innoPoints : 0}
              </span>
              <span>InnoPoints</span>
            </div>

            <Link href="/profile" className="flex items-center">
              {user.pfpImage ? (
                <Image
                  src={
                    process.env.NEXT_PUBLIC_RESOURCE_ASSETS_URL + user.pfpImage
                  }
                  alt="Profile Picture"
                  width={40}
                  height={40}
                  className="mr-3 rounded-full"
                />
              ) : (
                <ProfileSVG height={40} width={40} />
              )}
              Howdy,
              <span className="ml-2">
                {user.nickname ? user.nickname + '!' : 'guest!'}
              </span>
            </Link>
          </div>
        </>
      ) : (
        <div className="flex justify-start md:justify-end">
          <ConnectButton showBalance={false} chainStatus="none" />
        </div>
      )}
    </div>
  )
}

export default Navbar
