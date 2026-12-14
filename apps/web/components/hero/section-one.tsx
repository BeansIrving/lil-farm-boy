import React, { useEffect } from 'react'

import gsap, { Power1, Power2, Power4 } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

import SectionOne from 'public/assets/cotlin-section/section-1.svg'

import CotlinMessage from 'public/assets/pfp-section/cotlin-m2.svg'

import PFP1 from 'public/assets/pfp-section/pfp-1.svg'
import PFP2 from 'public/assets/pfp-section/pfp-2.svg'
import PFP3 from 'public/assets/pfp-section/pfp-3.svg'
import PFP4 from 'public/assets/pfp-section/pfp-4.svg'
import PFP5 from 'public/assets/pfp-section/pfp-5.svg'
import PFP6 from 'public/assets/pfp-section/pfp-6.svg'
import Typed from 'react-typed'

const SectionOnePage = () => {
  const openMessage = () => {
    gsap.to('#cotlin-m2_svg__pop-up2', {
      opacity: 1,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
    })

    gsap.to('#cotlin-m2_svg__eye-one', {
      rotate: -90,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m2_svg__eye-two', {
      rotate: -90,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m2_svg__mouth', {
      scaleX: 1.4,
      autoAlpha: 1,
      duration: 0.8,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const closeMessage = () => {
    gsap.to('#cotlin-m2_svg__pop-up2', {
      opacity: 0,
      duration: 1,

      x: -100,
      y: 20,
      ease: Power4.easeOut,
    })

    gsap.to('#cotlin-m2_svg__eye-one', {
      rotate: 0,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
    gsap.to('#cotlin-m2_svg__eye-two', {
      rotate: 0,
      duration: 0.8,
      x: 0,
      y: 0,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#cotlin-m2_svg__mouth', {
      scaleX: 1,
      autoAlpha: 1,
      duration: 0.8,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnHover = () => {
    gsap.to('#pfp-1_svg__pfp-1', {
      scale: 1.1,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-1_svg__bg-1', {
      y: 30,
      scale: 0.9,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnHoverTwo = () => {
    gsap.to('#pfp-2_svg__pfp-2', {
      scale: 1.2,
      y: -11,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-2_svg__bg-2', {
      y: 30,
      scale: 0.9,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnHoverThree = () => {
    gsap.to('#pfp-3_svg__pfp-3', {
      scale: 1.2,
      y: -12,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-3_svg__bg-3', {
      y: 30,
      scale: 0.9,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnHoverFour = () => {
    gsap.to('#pfp-4_svg__pfp-4', {
      scale: 1.05,
      y: 7,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-4_svg__bg-4', {
      y: 30,
      scale: 0.9,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnHoverFive = () => {
    gsap.to('#pfp-5_svg__pfp-5', {
      scale: 1.15,
      y: -5,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-5_svg__bg-5', {
      y: 30,
      scale: 0.9,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnHoverSix = () => {
    gsap.to('#pfp-6_svg__pfp-6', {
      scale: 1.15,
      y: -6,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-6_svg__bg-6', {
      y: 30,
      scale: 0.9,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnLeave = () => {
    gsap.to('#pfp-1_svg__pfp-1', {
      scale: 1,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-1_svg__bg-1', {
      y: 0,
      scale: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnLeaveTwo = () => {
    gsap.to('#pfp-2_svg__pfp-2', {
      scale: 1,
      y: 0,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-2_svg__bg-2', {
      y: 0,
      scale: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnLeaveThree = () => {
    gsap.to('#pfp-3_svg__pfp-3', {
      scale: 1,
      y: 0,
      autoAlpha: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-3_svg__bg-3', {
      y: 0,
      scale: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnLeaveFour = () => {
    gsap.to('#pfp-4_svg__pfp-4', {
      scale: 1,
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-4_svg__bg-4', {
      y: 0,
      scale: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnLeaveFive = () => {
    gsap.to('#pfp-5_svg__pfp-5', {
      scale: 1,
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-5_svg__bg-5', {
      y: 0,
      scale: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  const pfpAnimationOnLeaveSix = () => {
    gsap.to('#pfp-6_svg__pfp-6', {
      scale: 1,
      autoAlpha: 1,
      y: 0,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })

    gsap.to('#pfp-6_svg__bg-6', {
      y: 0,
      scale: 1,
      duration: 1,
      ease: Power4.easeOut,
      transformOrigin: '50% 50%',
    })
  }

  return (
    <section
      className="relative h-[auto] py-[5rem] w-[auto] flex flex-col items-center justify-center bg-[#e3ebea] z-[2]"
      id="section-1"
    >
      <div
        className="absolute bottom-11 left-0 md:left-11 z-[9]"
        onMouseEnter={openMessage}
        onMouseLeave={closeMessage}
      >
        <CotlinMessage className="w-[80vw] md:w-[50vw] lg:w-[30rem] floating " />
      </div>
      <div className="p-5 flex flex-col items-center text-[#223843] max-w-[85rem] ">
        <h1 className="text-center font-[Roundo-Bold] text-4xl">
          <Typed
            strings={[
              'Are you a Lil Farm Boy?',
              'Unappreciated with your passion?',
            ]}
            typeSpeed={50}
            backSpeed={100}
            loop
          />
        </h1>

        <p className="text-2xl px-5 text-center">
          Still building your digital identity and want to level up using your
          passion and skills?
        </p>
      </div>
      <div className="flex  flex-wrap flex-row justify-center items-end gap-5 lg:max-w-[60rem] z-[5]">
        <PFP1
          className="w-[18rem]"
          onMouseEnter={pfpAnimationOnHover}
          onMouseLeave={pfpAnimationOnLeave}
        />
        <PFP2
          className="w-[18rem] "
          onMouseEnter={pfpAnimationOnHoverTwo}
          onMouseLeave={pfpAnimationOnLeaveTwo}
        />
        <PFP3
          className="w-[18rem] "
          onMouseEnter={pfpAnimationOnHoverThree}
          onMouseLeave={pfpAnimationOnLeaveThree}
        />
        <PFP4
          className="w-[18rem]"
          onMouseEnter={pfpAnimationOnHoverFour}
          onMouseLeave={pfpAnimationOnLeaveFour}
        />
        <PFP5
          className="w-[18rem]"
          onMouseEnter={pfpAnimationOnHoverFive}
          onMouseLeave={pfpAnimationOnLeaveFive}
        />
        <PFP6
          className="w-[18rem]"
          onMouseEnter={pfpAnimationOnHoverSix}
          onMouseLeave={pfpAnimationOnLeaveSix}
        />
      </div>
    </section>
  )
}

export default SectionOnePage
