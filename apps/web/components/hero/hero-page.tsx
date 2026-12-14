import React, { useEffect, useState } from 'react'

import Art from 'public/assets/lfb-image-comparison.svg'
import CotlinMessage from 'public/assets/hero/cotlin-m1.svg'
import useXrayAnimation from 'app/animations/useXrayAnimation'

import gsap, { Power1, Power2, Power4 } from 'gsap'

const HeroPage = () => {
  useXrayAnimation()

  const openMessage = () => {
    gsap.to('#cotlin-m1_svg__pop-up1', {
      opacity: 1,
      duration: 0.8,

      x: 0,
      y: 0,
      ease: Power4.easeOut,
    })

    gsap.to('#cotlin-m1_svg__eye-one', {
      rotate: 90,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m1_svg__eye-two', {
      rotate: 90,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m1_svg__mouth', {
      scaleX: 1.4,
      autoAlpha: 1,
      duration: 0.8,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const closeMessage = () => {
    gsap.to('#cotlin-m1_svg__pop-up1', {
      opacity: 0,
      duration: 1,

      x: 100,
      y: 100,
      ease: Power4.easeOut,
    })

    gsap.to('#cotlin-m1_svg__eye-one', {
      rotate: 0,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
    gsap.to('#cotlin-m1_svg__eye-two', {
      rotate: 0,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m1_svg__mouth', {
      scaleX: 1,
      autoAlpha: 1,
      duration: 0.8,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  return (
    <div className="relative w-full h-[100vh]  object-contain" id="home-art">
      <div
        className="absolute bottom-11 right-11"
        onMouseEnter={openMessage}
        onMouseLeave={closeMessage}
      >
        <CotlinMessage className="w-[80vw] md:w-[50vw] lg:w-[30rem] floating " />
      </div>

      <Art className="fixed top-[3rem] xl:top-0 w-full h-[100vh] object-cover -z-[1]" />
      {/* <ArtMobile className="fixed top-[3rem] xl:top-0 w-screen h-[100vh] object-cover -z-[1] inline-block xl:hidden" /> */}
    </div>
  )
}

export default HeroPage
