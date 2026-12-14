import Link from 'next/link'
import React from 'react'
import { navigations } from 'components/Navbar'
import Image from 'next/image'

import FooterTop from 'public/assets/footer-section/footer.svg'
import Logo from 'public/assets/logo-with-text.svg'

import Discord from 'public/assets/footer-section/Discord.svg'
import Twitter from 'public/assets/footer-section/Twitter.svg'
import Instagram from 'public/assets/footer-section/Instagram.svg'
import Telegram from 'public/assets/footer-section/telegram.svg'

const Footer = () => {
  return (
    <footer className="relative flex justify-center text-white bg-[transparent] w-full z-[4]">
      <FooterTop className="absolute -top-3 md:-top-11  w-[full]" />
      <div
        className="absolute top-5 bg-[#223842]  h-[auto] w-full px-[5rem] flex flex-col gap-2 
          items-center md:flex-row justify-between md:items-end py-[1rem]"
      >
        <div>
          <Logo className="w-36" />
        </div>
        <div>
          <p className="text-center">All Rights Reserved 2023</p>
        </div>

        <ul className="flex flex-row items-end gap-5">
          <li className="duration-300 hover:scale-125 active:scale-90">
            <Link
              href="https://discord.com/invite/lilfarmboynft"
              target="_blank"
            >
              <Discord className="w-10" />
            </Link>
          </li>
          <li className="duration-300 hover:scale-125 active:scale-90">
            <Link href="https://t.me/LilFarmBoyNFT" target="_blank">
              <Telegram className="w-8" />
            </Link>
          </li>
          <li className="duration-300 hover:scale-125 active:scale-90">
            <Link href="https://twitter.com/LilFarmBoyNFT" target="_blank">
              <Twitter className="w-8" />
            </Link>
          </li>
          <li className="duration-300 hover:scale-125 active:scale-90">
            <Link
              href="https://www.instagram.com/lilfarmboynft/"
              target="_blank"
            >
              <Instagram className="w-8" />
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}

export default Footer
