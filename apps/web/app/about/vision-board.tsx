import React from 'react'
import Image from 'next/image'

const VisionBoardPage = () => {
  return (
    <div
      className={`relative h-[auto] py-[2rem] bg-[#b17c67] flex flex-col lg:flex-row items-center justify-end w-screen gap-5`}
    >
      <div
        className={`relative faded-corners h-[auto] py-[10rem] lg:py-[2rem] bg-[url("/assets/about/vision-board/wood-bg.webp")] bg-no-repeat bg-cover bg-center  flex flex-col lg:flex-row items-center justify-end w-screen gap-5`}
      >
        <div className="flex flex-col 2xl:flex-row items-center justify-end gap-5 ">
          <h1 className="text-center font-bold font-[Roundo-Bold] sm:text-xl md:text-4xl text-white">
            Vision Board to Innovart
          </h1>
          <Image
            src="/assets/about/vision-board/vision-board-transparent.webp"
            alt=""
            width={1200}
            height={1200}
            className="z-[9999999]"
          />
        </div>
      </div>
    </div>
  )
}

export default VisionBoardPage
