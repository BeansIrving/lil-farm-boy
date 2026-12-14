import React, { useEffect, useRef, useState } from 'react'

import SeparateTop from 'public/assets/about/separator-bot-brown.svg'
import SeparateBot from 'public/assets/about/separator-wavy-top-faq.svg'
import CloseButton from 'public/assets/lore/close-button.svg'

import Image from 'next/image'

const AboutStandOutPage = () => {
  const [showModal, setIsShowModal] = useState(false)

  const handleClick = () => {
    setIsShowModal(!showModal)
  }

  const playVideo = useRef(null)

  const hide = 'hidden'
  const show = 'auto'

  useEffect(() => {
    showModal
      ? (document.body.style.overflowY = hide)
      : (document.body.style.overflowY = show)
  }, [showModal])

  return (
    <>
      <div
        className={`relative flex justify-center h-[auto] py-[10rem] lg:py-0 lg:h-[120vh] bg-fixed bg-[url("/assets/about/standout-section/innovart-night-bg.webp")]  bg-cover bg-no-repeat bg-top w-full gap-5 z-[1]`}
      >
        <SeparateTop className="absolute -top-1 md:-right-5 w-[105vw] z-[99999] " />
        <SeparateBot className="absolute -bottom-2 md:-left-0 w-[105vw] z-[999999] " />

        <div className="flex flex-col lg:flex-row justify-center items-center max-w-[80rem] w-full gap-5">
          <Image
            src="/assets/about/standout-section/what-makes-lfb.svg"
            alt="Member"
            width={400}
            height={400}
            className="rounded-3xl mb-2 select-none"
          />
          <div
            className="duration-300 active:scale-95 hover:scale-110  cursor-pointer"
            onClick={handleClick}
          >
            <Image
              src="/assets/about/standout-section/video-player.svg"
              alt="Member"
              width={650}
              height={650}
              className="rounded-3xl mb-2 select-none"
            />
          </div>
        </div>
      </div>
      {showModal && (
        <>
          <div className="fixed flex justify-center items-center top-0 z-[999999999999999] h-[100vh] w-screen bg-[#e3ebea]">
            <div
              className="fixed top-2 right-2 lg:top-5 lg:right-5 text-white z-[999999999999] cursor-pointer modal-manga"
              onClick={() => handleClick()}
            >
              <CloseButton className="w-[3rem] duration-300 active:scale-95 hover:scale-125" />
            </div>
            <div className="custom-video-player flex justify-center items-center">
              <video
                ref={playVideo}
                controls
                autoPlay
                src={'/assets/video/explainer-video.mp4'}
                className={`fixed bottom-0 top-0 left-0 right-0 w-screen h-screen z-10`}
              ></video>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default AboutStandOutPage
