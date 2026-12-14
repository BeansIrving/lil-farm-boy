import React from 'react'
import SeparateBot from 'public/assets/separator-wavy-top.svg'
import SeparateTop from 'public/assets/separator-wavy-bot.svg'
import LevelArtDesc from 'public/assets/team/team-level-art/level-art-description.svg'
import LevelArtDescMobile from 'public/assets/team/team-level-art/level-art-description-mobile.svg'
import Image from 'next/image'
import Link from 'next/link'

const LevelArtPage = () => {
  return (
    <>
      <div
        className='relative h-[130vh] md:h-[120vh] 
            flex flex-col lg:flex-row items-center justify-start
            bg-[url("/assets/team/team-level-art/level-art-bg.webp")] 
            bg-fixed bg-cover bg-no-repeat bg-top w-screen gap-5
            px-5 lg:px-[5rem] 2xl:px-[10rem]'
        id="THS-Section"
      >
        <SeparateTop className="absolute -top-1 md:-left-5 w-[105vw]" />
        <SeparateBot className="absolute -bottom-1 md:-left-5 w-[105vw]" />

        <div className="absolute top-[10rem] lg:top-[20rem] right-0 z-[1]">
          <Image
            src={'/assets/team/team-level-art/level-art-logo.webp'}
            alt="Level Art"
            width={500}
            height={500}
            // className="rounded-3xl mb-2"
          />
        </div>

        <div className="flex items-end w-full h-full max-w-[85rem] z-[2]">
          <Link
            href="https://twitter.com/LevelArtNft"
            className="absolute bottom-[0rem] hidden lg:inline-block"
            target="_blank"
          >
            <LevelArtDesc className="w-[250px] mb-[10rem] hidden sm:w-[30rem] lg:w-[40rem] lg:inline-block duration-300 active:scale-95 hover:scale-105" />
          </Link>

          <Link
            href="https://twitter.com/LevelArtNft"
            className="absolute bottom-[0rem] inline-block lg:hidden"
            target="_blank"
          >
            <LevelArtDescMobile className="w-[90vw] mb-[5rem] sm:w-[30rem] inline-block lg:hidden duration-300 active:scale-95" />
          </Link>
        </div>
      </div>
    </>
  )
}

export default LevelArtPage
