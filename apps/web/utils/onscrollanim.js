import React, { useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

const OnScrollAnim = () => {
  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  useEffect(() => {
    gsap.registerPlugin(MotionPathPlugin, ScrollTrigger)

    let sections = gsap.utils.toArray('section')

    let test = gsap.timeline({
      scrollTrigger: {
        trigger: '#track',
        start: 0,
        end: () => '+=' + (window.innerHeight * (sections.length - 1) + 50),
        scrub: true,
        // markers: true,
      },
    })

    test.fromTo(
      '#element',
      { x: 0, y: 0 },
      {
        ease: 'none',
        motionPath: {
          path: sections.map((section, i) => {
            console.log(section.getAttribute('data-x') + 'vw')
            return {
              x: section.getAttribute('data-x') + 'vw',
              y: (i + 1) * 100 + 'vh',
            }
          }),
          //   autoRotate: true,
        },
      },
    )

    //Banner Animation
    let ani = gsap.timeline()
    ani.fromTo(
      '#element',
      { xPercent: 0, yPercent: 120 },
      {
        duration: 6,
        ease: 'power1.inOut',
        immediateRender: true,
        repeat: -1,
        repeatDelay: 0,
        yoyo: true,
        motionPath: {
          path: [
            { xPercent: 0, yPercent: 100 },
            { xPercent: 50, yPercent: 30 },
            { xPercent: 100, yPercent: 60 },
            { xPercent: 180, yPercent: 20 },
            { xPercent: 200, yPercent: 0 },
            { xPercent: 250, yPercent: -20 },
          ],
        },
      },
    )
  }, [])

  return {
    goToTop,
  }
}

export default OnScrollAnim
