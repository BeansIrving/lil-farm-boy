'use client'
import React, { useEffect, useState } from 'react'
import SideLFB from 'public/assets/about/first-section/lfb-side.svg'
import SideCotlin from 'public/assets/about/first-section/cotlin-side.svg'
import SideLilPass from 'public/assets/about/first-section/lil-pass-side.svg'
import Image from 'next/image'
import gsap, { Power1, Power2, Power4 } from 'gsap'

const dataLFB = [
  {
    id: 1,
    title: 'About Lil Farm Boy',
    subTitle: 'Lil Farm Boy',
    imgUrl: '/assets/about/first-section/icon-lfb.webp',
    description:
      'Lil Farm Boy is a 5,999 NFT PFP collection in Ethereum with an exclusive community crazy about art, web3 and AI - while offering tools for its holders. \n\n',
    description2:
      'It is a story about you, who at some point, were undervalued and unappreciated for your passion at your current environment, who needed someone and somewhere to belong to. Come explore and grow with an amazing community that appreciates. ',
    description3:
      'Get ready to embark on a journey of discovery with the Lil Farm Boy and our community.',
  },
  {
    id: 2,
    title: 'About Cotlin',
    subTitle: 'Cotlin',
    imgUrl: '/assets/about/first-section/icon-cotlin.webp',
    description:
      "In Lil Farm Boy, we have a virtual companion and AI assistant! Cotlin is our native AI robot that is specially made to accommodate to Lil Farm Boy holders, by offering chat services, prompt responses, and more!",
  },
  {
    id: 3,
    title: 'About Innovart',
    subTitle: 'Innovart',
    imgUrl: '/assets/about/first-section/icon-innovart.webp',
    description:
      "The fictional place where Lil Farm Boy's lore took place, now the spiritual form of LFB's vision to reconcile art and tech to make web3 and the future a better, more awesome space!",
  },
  {
    id: 4,
    title: 'About Lil Pass',
    subTitle: 'Lil Pass',
    imgUrl: '/assets/about/first-section/icon-lil-pass.webp',
    description:
      "Lil Pass is your only access to freely enter Innovart. Only those qualified may enter. They may or may not give you access to something or somewhere else...",
  },
]

const AboutLFBPage = () => {
  const [selectedID, setSelectedID] = useState(1)

  const handleClick = (id: number) => {
    switch (id) {
      case 1:
        return (
          <SideLFB className="anim-image absolute bottom-0 lg:top-0 right-0 w-[250px] opacity-50 sm:opacity-100 sm:w-[25rem] lg:w-[40rem] z-[1]" />
        )
      case 2:
        return (
          <>
            <SideCotlin className="anim-image absolute bottom-0 lg:top-0 right-16 w-[250px] opacity-50 sm:opacity-100 sm:w-[25rem] lg:w-[40rem] z-[1]" />
          </>
        )
      case 3:
        return (
          <div className="anim-image absolute bottom-0 lg:bottom-[0rem] right-0 z-[1] opacity-50 sm:opacity-100">
            <div className="h-[300px] lg:h-[800px] w-[500px] lg:w-[1000px] ">
              <Image
                src={'/assets/about/first-section/innovart-side.webp'}
                alt="Picture of the author"
                fill
              />
            </div>
          </div>
        )
      case 4:
        return (
          <>
            <SideLilPass className="anim-image absolute bottom-[10rem] lg:top-[12rem] right-11 w-[250px] opacity-50 sm:opacity-100 sm:w-[25rem] lg:w-[40rem] z-[1]" />
          </>
        )
    }
  }

  useEffect(() => {
    gsap.fromTo(
      '.anim-image',
      { x: 1200 },
      { x: 0, duration: 1, ease: Power4.easeOut },
    )
  }, [selectedID])

  return (
    <div
      className="relative h-[auto] py-[10rem] lg:h-[100vh] w-full flex flex-row my-[5rem] p-[2rem] lg:p-[5rem] 2xl:pl-[15rem]  
                  items-start justify-center lg:justify-start bg-[#e3ebea] text-[#223843] z-[999999]"
      id="about-section"
    >
      <div className="flex flex-col max-w-[40rem] gap-5 ">
        {dataLFB
          .filter(filterData => filterData.id === selectedID)
          .map(data => {
            return (
              <>
                <h1 className="text-center md:text-left font-[Roundo-Bold] text-4xl z-[3]">
                  {data.title}
                </h1>
                <p className="text-2xl text-center md:text-left mb-5 z-[3]">
                  {data.description}

                  {data.description2}

                  {data.description3}
                </p>
              </>
            )
          })}

        <h1 className="text-center md:text-left font-[Roundo-Bold] text-xl mb-5 z-[2]">
          Here are 4 things you should know about:
        </h1>

        <ul className="flex flex-row flex-wrap justify-center lg:justify-start gap-8 items-end">
          {dataLFB.map(data => {
            return (
              <li
                className="flex flex-col items-center justify-end z-[2]"
                key={data.id}
              >
                <button
                  className="border-4 origin-bottom duration-300 
                        hover:scale-125 hover:border-[#ec7000] 
                        focus:scale-125 focus:border-[#ec7000] 
                        rounded-full"
                  onClick={() => setSelectedID(data.id)}
                >
                  <Image
                    src={data.imgUrl}
                    alt="Picture of the author"
                    width={100}
                    height={100}
                  />
                </button>

                <h1 className="text-center md:text-left font-[Roundo-Bold] text-xl">
                  {data.subTitle}
                </h1>
              </li>
            )
          })}
        </ul>
        <div className="hidden xl:inline-block">{handleClick(selectedID)}</div>
      </div>
    </div>
  )
}

export default AboutLFBPage
