'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import LfbLogoSVG from 'public/assets/svg/lfb-logo.svg'
import MenuBar from 'public/assets/svg/burger.svg'
import MenuClose from 'public/assets/svg/close.svg'
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <header>
      <nav className="flex items-center justify-between w-full p-4 bg-black">
        <Link href={'/'}>
          <LfbLogoSVG className="w-48" />
        </Link>

        {/* {MOBILE NAV} */}
        <div className="md:hidden">
          {!isOpen ? (
            <MenuBar
              className="w-8 cursor-pointer fill-white"
              onClick={() => {
                setIsOpen(!isOpen)
              }}
            />
          ) : (
            <MenuClose
              className="w-8 cursor-pointer fill-white"
              onClick={() => {
                setIsOpen(!isOpen)
              }}
            />
          )}
        </div>

        {/* {DESKTOP NAV} */}
        <ul className="hidden gap-4 text-white md:flex">
          <Link href={'/raffles'} className="duration-200 hover:scale-105">
            Raffles
          </Link>
          <Link href={'/clients'} className="duration-200 hover:scale-105">
            Clients
          </Link>
        </ul>
      </nav>

      {isOpen && (
        <div className="text-black bg-[#f1f3f4] shadow-xl md:hidden">
          <ul className="flex flex-col items-center justify-center">
            <Link
              href={'/raffles'}
              className="w-full py-4 text-center duration-200 hover:scale-[102%] hover:bg-black/80 hover:text-white"
            >
              Raffles
            </Link>
            <Link
              href={'/clients'}
              className="w-full py-4 text-center duration-200 hover:scale-[102%] hover:bg-black/80 hover:text-white"
            >
              Clients
            </Link>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Navbar
