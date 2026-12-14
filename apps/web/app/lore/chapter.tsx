import React, { useEffect, useState } from 'react'
import gsap, { Power1, Power2, Power4 } from 'gsap'
import Image from 'next/image'
import NextButton from 'public/assets/lore/next-button.svg'
import PrevButton from 'public/assets/lore/prev-button.svg'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link as LinkS } from 'react-scroll'
import OnScrollAnim from 'utils/onscrollanim'

interface MangaProps {
  chapter: number
}

const chapterData = [
  {
    chapter: 1,
    chapter_cover: '/assets/lore/chapters/01.webp',
    page: 2,
  },

  {
    chapter: 2,
    chapter_cover: '/assets/lore/chapters/02.webp',
    page: 3,
  },
]

const pageData = [
  // Chapter 1
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/01.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/02.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/03.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/04.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/05.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/06.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/07.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/08.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/09.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/10.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/11.webp',
  },
  {
    chapter: 1,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-1_1/12.webp',
  },

  // Chapter 1.2

  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/01-2.webp',
  },
  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/02-2.webp',
  },
  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/03-2.webp',
  },
  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/04-2.webp',
  },
  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/05-2.webp',
  },
  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/06-2.webp',
  },
  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/07-2.webp',
  },
  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/08-2.webp',
  },
  {
    chapter: 1,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-1_2/09-2.webp',
  },

  //chapter 2

  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/01.webp',
  },
  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/02.webp',
  },
  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/03.webp',
  },
  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/04.webp',
  },
  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/05.webp',
  },
  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/06.webp',
  },
  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/07.webp',
  },
  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/08.webp',
  },
  {
    chapter: 2,
    page: 1,
    imgUrl: '/assets/lore/chapters/chapter-2_1/10.webp',
  },

  // Chapter 2.2

  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/01.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/02.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/03.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/04.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/05.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/06.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/07.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/08.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/09.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/10.webp',
  },
  {
    chapter: 2,
    page: 2,
    imgUrl: '/assets/lore/chapters/chapter-2_2/11.webp',
  },

  // Chapter 2.3
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/01.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/02.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/03.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/04.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/05.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/06.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/07.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/08.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/09.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/10.webp',
  },
  {
    chapter: 2,
    page: 3,
    imgUrl: '/assets/lore/chapters/chapter-2_3/11.webp',
  },
]

const ChapterPage = ({ chapter }: MangaProps) => {
  gsap.registerPlugin(ScrollTrigger)

  const [selectedPage, setSelectedPage] = useState(0)

  useEffect(() => {
    console.log(chapter)
    gsap.fromTo(
      '.modal-manga',
      { y: -2000 },
      { y: 0, duration: 1, ease: Power4.easeOut },
      // { y: -2000 },
      // { y: 0, duration: 1, ease: Power4.easeOut },
    )
  }, [])

  useEffect(() => {
    window.scrollTo({
      top: 0,
    })
  }, [selectedPage])

  return (
    <>
      <div
        id="top"
        className="absolute h-[auto] py-[5rem] w-screen flex flex-col justify-center items-center z-[999999999999999] bg-[#e3ebea] text-[#243843] modal-manga"
      >
        {selectedPage === 0 ? (
          <>
            <div className="h-[120vh] flex items-center justify-center">
              {chapterData
                .filter(datafilter => datafilter.chapter === chapter)
                .map(data => {
                  return (
                    <>
                      <div
                        key={data.chapter}
                        className="flex flex-col justify-center items-center h-[100vh]"
                        onClick={() => setSelectedPage(1)}
                      >
                        <Image
                          src={data.chapter_cover}
                          className="pointer-events-none select-none mb-5 z-[999999999999]"
                          alt="text"
                          width={600}
                          height={600}
                        />
                        <button
                          disabled={selectedPage === chapterData.length}
                          onClick={() => setSelectedPage(selectedPage + 1)}
                        >
                          <NextButton className="w-[3rem] mb-[5rem]" />
                        </button>
                      </div>
                    </>
                  )
                })}
            </div>
          </>
        ) : (
          <>
            {pageData
              .filter(
                filterPage =>
                  filterPage.page === selectedPage &&
                  filterPage.chapter === chapter,
              )
              .map(data => {
                return (
                  <>
                    <div className="flex flex-col justify-center items-center">
                      <Image
                        src={data.imgUrl}
                        className="pointer-events-none select-none my-10 z-[999999999999]"
                        alt="text"
                        width={600}
                        height={600}
                      />
                    </div>
                  </>
                )
              })}

            {chapterData
              .filter(filterData => filterData.chapter === chapter)
              .map(data => {
                return (
                  <div className="flex flex-row justify-center gap-5 pb-[5rem]">
                    <button
                      disabled={selectedPage < 0}
                      onClick={() => setSelectedPage(selectedPage - 1)}
                    >
                      <PrevButton className="w-[3rem]" />
                    </button>
                    <button
                      disabled={selectedPage === data.page}
                      className={
                        selectedPage === data.page ? 'hidden' : `inline-block`
                      }
                      onClick={() => setSelectedPage(selectedPage + 1)}
                    >
                      <NextButton className="w-[3rem]" />
                    </button>
                  </div>
                )
              })}
          </>
        )}
      </div>
    </>
  )
}

export default ChapterPage
