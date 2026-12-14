'use client'

import { SetStateAction, useEffect, useLayoutEffect, useState } from 'react'
import { gsap, Power1 } from 'gsap'

import { ScrollTrigger } from 'gsap/ScrollTrigger'

import SeparateBot from 'public/assets/about/separator-wavy-top.svg'
import SeparateTop from 'public/assets/about/separator-wavy-bot.svg'

import SideLFB from 'public/assets/about/first-section/lfb-side.svg'
import SideCotlin from 'public/assets/about/first-section/cotlin-side.svg'
import SideLilPass from 'public/assets/about/first-section/lil-pass-side.svg'

import IconLFB from 'public/assets/about/first-section/icon-lfb.webp'
import IconCotlin from 'public/assets/about/first-section/icon-cotlin.webp'
import IconInnovart from 'public/assets/about/first-section/icon-innovart.webp'
import IconLilPass from 'public/assets/about/first-section/icon-lil-pass.webp'
import AboutLFBPage from './about-lfb'
import CollectionPage from './collection'
import VisionBoardPage from './vision-board'
import FAQPage from './faq-lfb'
import AboutStandOutPage from './about-standout'

const About = () => {
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to('.slide-track-left', {
        x: -1000,
        duration: 25,
        repeat: Infinity,
        yoyo: true,
        ease: Power1.easeInOut,
      })

      gsap.to('.slide-track-right', {
        x: 1000,
        duration: 25,
        repeat: Infinity,
        yoyo: true,
        ease: Power1.easeInOut,
      })
    }, '#about')

    return () => ctx.revert()
  }, [])

  return (
    <>
      <div
        id="splash"
        className='relative h-[75vh] w-screen bg-[url("/assets/about/first-section/innovart-bg.webp")] bg-top bg-cover bg-no-repeat'
      >
        <SeparateBot className="absolute -bottom-1 md:-left-5 w-[105vw]" />
      </div>
      <div
        className="flex flex-col items-center justify-center bg=[#e3ebea]"
        id="about"
      >
        <AboutLFBPage />

        <CollectionPage />

        <VisionBoardPage />

        <AboutStandOutPage />

        <FAQPage />

        {/* BLANK */}
        {/* <div id="blank-space" className="flex flex-col w-full h-80"></div> */}
      </div>
    </>
  )
}

export default About
