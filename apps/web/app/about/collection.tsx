import React from 'react'
import SeparateBot from 'public/assets/about/separator-top-brown.svg'
import SeparateTop from 'public/assets/about/separator-wavy-bot.svg'
import Image from 'next/image'

const PFP_DATA_LEFT = [
  {
    id: 1,
    image: '/assets/about/pfp-section/01.webp',
  },
  {
    id: 2,
    image: '/assets/about/pfp-section/02.webp',
  },
  {
    id: 3,
    image: '/assets/about/pfp-section/03.webp',
  },
  {
    id: 4,
    image: '/assets/about/pfp-section/04.webp',
  },
  {
    id: 5,
    image: '/assets/about/pfp-section/05.webp',
  },
  {
    id: 6,
    image: '/assets/about/pfp-section/06.webp',
  },
  {
    id: 7,
    image: '/assets/about/pfp-section/07.webp',
  },
  {
    id: 8,
    image: '/assets/about/pfp-section/08.webp',
  },
  {
    id: 9,
    image: '/assets/about/pfp-section/09.webp',
  },

  {
    id: 10,
    image: '/assets/about/pfp-section/01.webp',
  },
  {
    id: 11,
    image: '/assets/about/pfp-section/02.webp',
  },
  {
    id: 12,
    image: '/assets/about/pfp-section/03.webp',
  },
]

const PFP_DATA_RIGHT = [
  {
    id: 1,
    image: '/assets/about/pfp-section/10.webp',
  },
  {
    id: 2,
    image: '/assets/about/pfp-section/12.webp',
  },
  {
    id: 3,
    image: '/assets/about/pfp-section/13.webp',
  },
  {
    id: 4,
    image: '/assets/about/pfp-section/14.webp',
  },
  {
    id: 5,
    image: '/assets/about/pfp-section/15.webp',
  },
  {
    id: 6,
    image: '/assets/about/pfp-section/16.webp',
  },
  {
    id: 7,
    image: '/assets/about/pfp-section/17.webp',
  },
  {
    id: 8,
    image: '/assets/about/pfp-section/18.webp',
  },
  {
    id: 9,
    image: '/assets/about/pfp-section/09.webp',
  },

  {
    id: 10,
    image: '/assets/about/pfp-section/10.webp',
  },
  {
    id: 11,
    image: '/assets/about/pfp-section/12.webp',
  },
  {
    id: 12,
    image: '/assets/about/pfp-section/13.webp',
  },

  {
    id: 10,
    image: '/assets/about/pfp-section/14.webp',
  },
  {
    id: 11,
    image: '/assets/about/pfp-section/15.webp',
  },
  {
    id: 12,
    image: '/assets/about/pfp-section/16.webp',
  },
]
const CollectionPage = () => {
  return (
    <div id="collection" className="relative flex flex-col w-full h-auto">
      <SeparateTop className="absolute -top-1 md:-left-0 w-[105vw] z-[99999] " />
      <SeparateBot className="absolute -bottom-1 md:-left-6 w-[105vw] z-[99999]" />
      <h1 className="absolute -top-[2rem] lg:top-0 text-md right-0 md:right-5 lg:right-16 sm:text-xl md:text-4xl font-bold font-[Roundo-Bold] text-[#223843] z-[999999]">
        The 5,999 Unique Collection
      </h1>

      <div className="slide-track-left">
        {PFP_DATA_LEFT.map(data => {
          return (
            <Image
              src={data.image}
              alt=""
              width={600}
              height={600}
              className="slide"
            />
          )
        })}
      </div>
      <div className="slide-track-right">
        {PFP_DATA_RIGHT.map(data => {
          return (
            <Image
              src={data.image}
              alt=""
              width={600}
              height={600}
              className="slide"
            />
          )
        })}
      </div>
    </div>
  )
}

export default CollectionPage
