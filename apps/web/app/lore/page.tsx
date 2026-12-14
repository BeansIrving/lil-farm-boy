'use client'
import React, { useEffect, useState } from 'react'

import NextButton from 'public/assets/lore/next-button.svg'
import PrevButton from 'public/assets/lore/prev-button.svg'
import CloseButton from 'public/assets/lore/close-button.svg'

import Image from 'next/image'
import { FreeMode, Navigation, Thumbs } from 'swiper'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import { Swiper, SwiperSlide } from 'swiper/react'

import './swiper.css'
import ChapterPage from './chapter'
import gsap, { Power1, Power2, Power4 } from 'gsap'

const LorePage = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null)
  const [selectedChapter, setSelectedChapter] = useState(1)
  const [isOpen, setIsOpen] = useState(false)

  const storeData = [
    {
      id: 1,
      imgUrl: '/assets/lore/chapters/chapter-1-cover.svg',
      title: 'Chapter 1',
      chapter: 1,
      subTitle: 'The Lil Farm Boy',
      isLive: true,
    },
    {
      id: 2,
      imgUrl: '/assets/lore/chapters/chapter-2-cover.svg',
      title: 'Chapter 2',
      chapter: 2,
      subTitle: 'An Old Book',
      isLive: true,
    },
    {
      id: 3,
      imgUrl: '/assets/lore/soon-cover.svg',
      title: 'Chapter 3',
      chapter: 3,
      subTitle: 'A Lil Robot',
      isLive: false,
    },
    {
      id: 4,
      imgUrl: '/assets/lore/soon-cover.svg',
      title: 'Chapter 4',
      chapter: 4,
      subTitle: 'Innovart - The City of Innovative Arts',
      isLive: false,
    },
  ]

  const handleClick = (isLive: any, chapter: number) => {
    setIsOpen(isLive)
    setSelectedChapter(chapter)
  }

  const handleClickClose = () => {
    gsap.fromTo(
      '.modal-manga',
      { y: 0 },
      { y: 2000, duration: 1, ease: Power4.easeOut },
    )
    setTimeout(() => {
      setIsOpen(!isOpen)
    }, 300)
  }

  return (
    <>
      {isOpen ? (
        <>
          <ChapterPage chapter={selectedChapter} />
          <div
            className="fixed top-2 right-2 lg:top-5 lg:right-5 text-white z-[999999999999] cursor-pointer modal-manga"
            onClick={() => handleClickClose()}
          >
            <CloseButton className="w-[3rem] duration-300 active:scale-95 hover:scale-125" />
          </div>
        </>
      ) : (
        ''
      )}

      <div className="flex flex-col h-[120vh] items-center  justify-center gap-5 py-[5rem] pt-[5rem] lore-transition">
        <h1 className="font-[RedHatDisplay-Bold] text-5xl text-[#1d2a34]">
          Lore
        </h1>
        <Swiper
          spaceBetween={20}
          // slidesPerView={slideCount}
          grabCursor={true}
          pagination={true}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          // loop={true}
          thumbs={{ swiper: thumbsSwiper }}
          modules={[FreeMode, Navigation, Thumbs]}
          breakpoints={{
            // when window width is >= 640px
            375: {
              width: 375,
              slidesPerView: 1,
            },

            640: {
              width: 640,
              slidesPerView: 1,
            },
            // when window width is >= 768px
            768: {
              width: 768,
              slidesPerView: 2,
            },

            1024: {
              width: 1024,
              slidesPerView: 3,
            },

            1280: {
              width: 1280,
              slidesPerView: 3,
            },

            1600: {
              width: 1600,
              slidesPerView: 4,
            },
          }}
          className="mySwiperTeam "
        >
          {storeData.map(data => {
            return (
              <>
                <SwiperSlide
                  key={data.id}
                  className=" select-none px-[1rem] flex flex-col items-center justify-center text-[#1d2a34]"
                >
                  <div
                    className={`relative h-[400px] xsm:h-[550px] sm:h-[650px] flex flex-col items-center px-0  ${
                      data.isLive ? 'cursor-pointer' : 'cursor-not-allowed'
                    } `}
                    onClick={
                      () => handleClick(data.isLive, data.chapter)
                      //  setSelectedChapter(data.chapter)
                    }
                  >
                    <div className="flip-card absolute ">
                      <div className="flip-card-inner">
                        <div className="flip-card-front">
                          <Image
                            src={'/assets/lore/back-cover.svg'}
                            className="pointer-events-none select-none mb-5 hidden xsm:inline-block"
                            alt="text"
                            width={350}
                            height={350}
                          />

                          <Image
                            src={'/assets/lore/back-cover.svg'}
                            className="pointer-events-none select-none mb-5 inline-block  xsm:hidden"
                            alt="text"
                            width={250}
                            height={250}
                          />
                        </div>
                        <div className="flip-card-back">
                          <Image
                            src={
                              data.isLive
                                ? data.imgUrl
                                : '/assets/lore/soon-cover.svg'
                            }
                            className="pointer-events-none select-none mb-5 hidden xsm:inline-block"
                            alt="text"
                            width={350}
                            height={350}
                          />
                          <Image
                            src={
                              data.isLive
                                ? data.imgUrl
                                : '/assets/lore/soon-cover.svg'
                            }
                            className="pointer-events-none select-none mb-5 inline-block xsm:hidden"
                            alt="text"
                            width={250}
                            height={250}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-[3rem] 2xl:mt-[0rem]">
                    <h1 className="font-[RedHatDisplay-Bold] text-2xl text-center">
                      {data.title}
                    </h1>
                    <p className="font-[RedHatDisplay-Regular] text-lg px-5 text-center">
                      {data.subTitle}
                    </p>
                  </div>
                </SwiperSlide>
              </>
            )
          })}
          <div className="swiper-button-prev z-[999999]">
            <PrevButton />
          </div>

          <div className="swiper-button-next z-[999999]">
            <NextButton />
          </div>
        </Swiper>
      </div>
    </>
  )
}

export default LorePage
