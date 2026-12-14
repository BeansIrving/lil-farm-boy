import React from 'react'
import SeparateBot from 'public/assets/separator-wavy-top.svg'
import THSDesc from 'public/assets/team/team-ths/ths-description.svg'
import THSDescMobile from 'public/assets/team/team-ths/ths-description-mobile.svg'
import Link from 'next/link'

const THSPage = () => {
  return (
    <>
      <div
        className='relative h-[130vh] md:h-[90vh] 
                flex flex-col lg:flex-row items-center justify-start
                bg-[url("/assets/team/team-ths/ths-bg.webp")] 
                bg-fixed bg-cover bg-no-repeat bg-top w-screen gap-5
                px-5 lg:px-[5rem] 2xl:px-[10rem]'
        id="THS-Section"
      >
        <SeparateBot className="absolute -bottom-1 md:-left-5 w-[105vw]" />

        <div className="flex w-full h-full max-w-[85rem]">
          <Link
            href="https://www.thehowdystudios.com/"
            target="_blank"
            className="absolute bottom-[10rem] hidden lg:inline-block"
          >
            <THSDesc className="w-[250px]  sm:w-[30rem] lg:w-[40rem] duration-300 active:scale-95 hover:scale-105" />
          </Link>

          <Link
            href="https://www.thehowdystudios.com/"
            className="absolute bottom-[10rem] inline-block lg:hidden"
            target="_blank"
          >
            <THSDescMobile className="w-[90vw] sm:w-[30rem] duration-300 active:scale-95" />
          </Link>
        </div>
      </div>
    </>
  )
}

export default THSPage
