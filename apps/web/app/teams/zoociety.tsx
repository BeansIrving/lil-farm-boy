import React from 'react'
import SeparateTop from 'public/assets/separator-wavy-bot.svg'
import LevelArtDesc from 'public/assets/team/zoociety/Zoociety-description.svg'
import LevelArtDescMobile from 'public/assets/team/zoociety/Zoociety-description-mobile.svg'
import ZoocietyLogo from 'public/assets/team/zoociety/zoociety-logo.svg'
import Image from 'next/image'
import Link from 'next/link'

import TwitterIcon from 'public/assets/team/zoociety/twitter-icon.svg'

const ZoocietyPage = () => {
  return (
    <div
      className='relative h-[auto] lg:h-[100vh] 
            flex flex-col lg:flex-row items-center justify-center
            bg-[url("/assets/team/zoociety/zoociety-bg.webp")] 
            
            bg-fixed bg-cover bg-no-repeat bg-top w-screen gap-5

            px-5 lg:px-[5rem] 2xl:px-[10rem] py-[10rem]'
      id="THS-Section"
    >
      <SeparateTop className="absolute -top-1 md:-left-5 w-[105vw] z-[2]" />

      <div className="flex flex-col lg:flex-row justify-between items-center w-full h-full max-w-[65rem] z-[1] gap-5">
        <div className="flex flex-col items-center justify-center gap-5">
          <ZoocietyLogo className="w-[250px] sm:w-[30rem] lg:w-[34rem]" />
          <Link href="https://zoociety.xyz/">
            <LevelArtDesc className="w-[250px] hidden sm:w-[30rem] lg:w-[40rem] lg:inline-block duration-300 active:scale-95 hover:scale-105" />
          </Link>

          <Link href="https://zoociety.xyz/">
            <LevelArtDescMobile className="w-[90vw]  sm:w-[30rem] inline-block lg:hidden duration-300 active:scale-95" />
          </Link>
        </div>
        <div className="flex flex-col  justify-center items-center text-white">
          <Image
            src={'/assets/team/zoociety/raldblox.svg'}
            alt="Member"
            width={200}
            height={200}
            className="rounded-3xl mb-2"
          />
          <h6 className="font-[RedHatDisplay-Bold] text-2xl text-[#fffff]">
            Rald Blox
          </h6>
          <p className="font-[RedHatDisplay-Regular] text-md mb-1">Founder</p>
          <Link href="https://twitter.com/raldblox" target="_blank">
            <p className="font-[RedHatDisplay-Regular] text-md">
              <TwitterIcon className="inline-block w-6 mx-1" />/ raldblox
            </p>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ZoocietyPage
