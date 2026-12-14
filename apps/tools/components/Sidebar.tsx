'use client'

import React, { useState } from 'react'
import { usePathname } from 'next/navigation'
import VaultSVG from 'public/assets/svg/vault.svg'
import WorkSVG from 'public/assets/svg/work.svg'
import VoteSVG from 'public/assets/svg/vote.svg'
import Web3ToolsSVG from 'public/assets/svg/web3-tools.svg'
import AIRobotSVG from 'public/assets/svg/ai-robot.svg'
import ShopSVG from 'public/assets/svg/shop.svg'
import EngageSVG from 'public/assets/svg/raid.svg'
import RaffleSVG from 'public/assets/svg/raffle.svg'
import LeaderboardSVG from 'public/assets/svg/leaderboard.svg'
import CaretUpSVG from 'public/assets/svg/caret-up.svg'
import CaretDownSVG from 'public/assets/svg/caret-down.svg'
import GallerySVG from 'public/assets/svg/gallery.svg'
import Link from 'next/link'
import LfbLogoSVG from 'public/assets/svg/lfb-logo.svg'
import ArrowLeft from 'public/assets/svg/arrow-left.svg'
import CotlinMessage from './CotlinMessage'

enum Dropdown {
  NONE,
  WEB3,
  AI,
}

interface SidebarProps {
  sidebarOpen: boolean
  setSidebarOpen: (open: boolean) => void
}

export const navs = [
  {
    icon: <VaultSVG width={25} height={25} />,
    title: 'Proof-of-Funds',
    url: '/',
    description:
      'A simplistic but detailed dashboard that logs our funds',
  },
  {
    icon: <GallerySVG width={25} height={25} />,
    title: 'NFT Gallery',
    url: '/nft-gallery',
    description:
      'Easily browse through our collection with our intuitive search and filter tools.',
  },
  {
    icon: <WorkSVG width={25} height={25} />,
    title: 'Proof-of-Work',
    url: '/proof-of-work',
    description:
      'Get regular updates on what the LFB team is cooking and buidling!',
  },

  {
    icon: <VoteSVG width={25} height={25} />,
    title: 'Community Voting',
    url: '/community-voting',
    description:
      'The power is in your hands! Band with the community to vote on future features and LFB pathways! ',
  },
  {
    icon: <Web3ToolsSVG width={25} height={25} />,
    title: 'Web3 Tools',
    isOpen: Dropdown.WEB3,
    description:
      'Cop great Web3 tools and become well-equipped for when it comes! ',
    subitems: [
      { title: 'NFT Wallpaper Generator', url: '/wallpaper-generator' },
      { title: 'NFT Banner Builder', url: '/banner-builder' },
      { title: 'NFT Dress Up', url: '/dress-up' },
    ],
  },
  {
    icon: <AIRobotSVG width={25} height={25} />,
    title: 'AI Tools',
    isOpen: Dropdown.AI,
    description:
      'Improve your prompts and get great AI features, all from your LFB Fam!',
    subitems: [
      { title: 'NFT Text-to-Video', url: '/text-to-video' },
      { title: 'AI Prompt Enhancer', url: '/prompt-enhancer' },
      { title: 'AI Generative Art', url: '/generative-art' },
    ],
  },
  {
    icon: <EngageSVG width={25} height={25} />,
    title: 'Engage-to-Earn',
    url: '/engage-to-earn',
    description:
      'Earn Innopoints by engaging! Use InnoPoints for nifty gifties in our Alpha Shop and Raffle!',
  },
  {
    icon: <ShopSVG width={25} height={25} />,
    title: 'Alpha Shop',
    url: '/alpha-shop',
    description:
      'Cop great items and freebies from our partners, all in one place!',
  },
  {
    icon: <RaffleSVG width={25} height={25} />,
    title: 'Alpha Raffle',
    url: '/alpha-raffle',
    description:
      'Stake your claim to earn prizes from our partners, all from your Lil Farm Boy fam!',
  },
  {
    icon: <LeaderboardSVG width={25} height={25} />,
    title: 'Leaderboard',
    url: '/leaderboard',
    description:
      'See how you fare against your peers and compete against them for more awesome stuff!',
  },
]

const Sidebar = ({ sidebarOpen, setSidebarOpen }: SidebarProps) => {
  const currPath = usePathname()
  const [isOpen, setIsOpen] = useState(Dropdown.NONE)

  let activeNav = navs.find(nav => nav.url === currPath)

  return (
    <div
      className={`min-h-screen  p-10 w-[350px] bg-gray-800 transition-transform duration-200   ${
        sidebarOpen ? 'relative ' : 'hidden md:block'
      }`}
    >
      {/* CLOSE BUTTON */}
      <ArrowLeft
        width={25}
        height={25}
        onClick={() => setSidebarOpen(false)}
        className="absolute cursor-pointer right-2 top-4 md:hidden"
      />
      <LfbLogoSVG />
      {/* navs */}
      <ul className="py-3 my-6 bg-white rounded-2xl">
        {navs.map((nav, key) => {
          if (typeof nav?.url !== 'undefined') {
            return (
              <li key={key}>
                <Link
                  href={nav.url}
                  onClick={() => setIsOpen(Dropdown.NONE)}
                  className={`flex items-center px-4 py-2  font-normal text-gray-900 focus-bg-gray-200 hover:bg-gray-700 hover:text-white  ${
                    currPath === nav.url ? 'bg-gray-200' : ''
                  }
                     ${nav.title !== 'Proof-of-Funds' && 'pointer-events-none'}
                    `}
                >
                  {nav.icon}
                  <span className="ml-3">
                    {nav.title}{' '}
                    {nav.title !== 'Proof-of-Funds' && (
                      <span className="text-sm text-gray-500 align-super">
                        Soon
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            )
          } else {
            return (
              <li>
                <button
                  type="button"
                  className={`flex items-center w-full px-4 py-2 text-base font-normal text-gray-900 transition hover:text-white duration-75 group hover:bg-gray-700 pointer-events-none`}
                  aria-controls="dropdown-example"
                  data-collapse-toggle="dropdown-example"
                  onClick={() =>
                    setIsOpen(
                      nav.isOpen === isOpen ? Dropdown.NONE : nav.isOpen,
                    )
                  }
                >
                  {nav.icon}

                  <span>
                    <span
                      className="flex-1 ml-3 text-left whitespace-nowrap"
                      sidebar-toggle-item
                    >
                      {nav.title}{' '}
                      <span className="text-sm text-gray-500 align-super">
                        Soon
                      </span>
                    </span>
                  </span>
                  {nav.isOpen === isOpen ? (
                    <CaretUpSVG height={25} width={25} />
                  ) : (
                    <CaretDownSVG height={25} width={25} />
                  )}
                </button>
                <ul
                  id="dropdown-example"
                  className={`py-2 space-y-2 ${
                    nav.isOpen !== isOpen && 'hidden'
                  }`}
                >
                  {nav.subitems?.map((item, itemKey) => (
                    <li key={itemKey}>
                      <Link
                        href={item.url}
                        className={`flex items-center w-full px-4 py-2 text-base font-normal text-gray-900 transition duration-75 pl-8 group hover:bg-gray-700 hover:text-white ${
                          currPath === item.url && 'bg-gray-200'
                        }`}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            )
          }
        })}
      </ul>

      {/* COTLIN */}

      <CotlinMessage
        description={activeNav?.description as string}
        title={activeNav?.title as string}
      />
    </div>
  )
}

export default Sidebar
