import React, { useEffect } from 'react'
import Token from 'public/assets/lilpass-section/lfb-token-logo.svg'
import CotlinMessage from 'public/assets/lilpass-section/cotlin-m3.svg'
import LFBTokenDesc from 'public/assets/lilpass-section/lfb-token-description.svg'

import gsap, { Power1, Power2, Power4 } from 'gsap'
import Link from 'next/link'

import Lottie from 'components/ClientLottie'
import AnimationData from 'public/lotties/lfb-token.json'

const LilPassPage = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: AnimationData,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  }
  const openMessage = () => {
    gsap.to('#cotlin-m3_svg__pop-up3', {
      opacity: 1,
      duration: 0.8,

      x: 0,
      y: 0,
      ease: Power4.easeOut,
    })

    gsap.to('#cotlin-m3_svg__eye-one', {
      rotate: 90,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m3_svg__eye-two', {
      rotate: 90,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m3_svg__mouth', {
      scaleX: 1.4,
      autoAlpha: 1,
      duration: 0.8,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const closeMessage = () => {
    gsap.to('#cotlin-m3_svg__pop-up3', {
      opacity: 0,
      duration: 1,

      x: 100,
      y: 100,
      ease: Power4.easeOut,
    })

    gsap.to('#cotlin-m3_svg__eye-one', {
      rotate: 0,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
    gsap.to('#cotlin-m3_svg__eye-two', {
      rotate: 0,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m3_svg__mouth', {
      scaleX: 1,
      autoAlpha: 1,
      duration: 0.8,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  return (
    <section
      className={`relative h-[100vh] flex flex-col lg:flex-row items-center justify-center bg-[#e3ebea] bg-cover bg-center w-auto gap-5`}
      id="section-3"
      data-x="85"
    >
      <div className="p-5 flex flex-col items-center w-screen text-[#223843] max-w-[40rem] z-[3] order-2 lg:order-1">
        <Link
          href={process.env.NEXT_PUBLIC_WHITEPAPER_URL ?? ''}
          target="_blank"
        >
          <LFBTokenDesc className="w-[250px]  sm:w-[30rem] lg:w-[30rem] duration-300 active:scale-95 hover:scale-105" />
        </Link>
      </div>

      <div className="flex w-[250px] sm:w-[15rem] lg:w-[30rem] z-[3] floating order-1 lg:order-2">
        <Lottie
          options={defaultOptions}
          width="auto"
          isClickToPauseDisabled={true}
        />
      </div>

      <div
        className="absolute bottom-11 right-0 md:right-11 z-[9]"
        onMouseEnter={openMessage}
        onMouseLeave={closeMessage}
      >
        <Link
          href={process.env.NEXT_PUBLIC_WHITEPAPER_URL ?? ''}
          target="_blank"
        >
          <CotlinMessage className="w-[80vw] md:w-[50vw] lg:w-[30rem] floating " />
        </Link>
      </div>
    </section>
  )
}

export default LilPassPage
