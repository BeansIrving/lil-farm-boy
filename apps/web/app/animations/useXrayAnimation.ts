import { gsap } from 'gsap'
import { useLayoutEffect } from 'react'

const useXrayAnimation = () => {
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const id = '.lfb-image-comparison_svg__cursor-main'
      const shadowid = '.lfb-image-comparison_svg__circle-shadow'

      const circle = document.querySelector(id)
      const circleshadow = document.querySelector(shadowid)

      gsap.set(circle, {
        xPercent: 0,
        yPercent: 0,
      })

      gsap.set(circleshadow, {
        xPercent: 0,
        yPercent: 0,
      })

      window.addEventListener('mousemove', moveCircle)

      function moveCircle(e: { clientX: any; clientY: any }) {
        gsap.to(circle, {
          duration: 0.34,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circleshadow, {
          duration: 0.34,
          x: e.clientX,
          y: e.clientY,
        })
      }

      const idv1 = '.lfb-image-comparison_svg__cursor1'
      const idv2 = '.lfb-image-comparison_svg__cursor2'
      const idv3 = '.lfb-image-comparison_svg__cursor3'
      const idv4 = '.lfb-image-comparison_svg__cursor4'
      const idv5 = '.lfb-image-comparison_svg__cursor5'
      const idv6 = '.lfb-image-comparison_svg__cursor6'
      const idv7 = '.lfb-image-comparison_svg__cursor7'
      const idv8 = '.lfb-image-comparison_svg__cursor8'
      const idv9 = '.lfb-image-comparison_svg__cursor9'
      const idv10 = '.lfb-image-comparison_svg__cursor10'

      const circle1 = document.querySelector(idv1)
      const circle2 = document.querySelector(idv2)
      const circle3 = document.querySelector(idv3)
      const circle4 = document.querySelector(idv4)
      const circle5 = document.querySelector(idv5)
      const circle6 = document.querySelector(idv6)
      const circle7 = document.querySelector(idv7)
      const circle8 = document.querySelector(idv8)
      const circle9 = document.querySelector(idv9)
      const circle10 = document.querySelector(idv10)

      const circlesData = [
        {
          circle: circle1,
        },
        {
          circle: circle2,
        },
        {
          circle: circle3,
        },
        {
          circle: circle4,
        },
        {
          circle: circle5,
        },
        {
          circle: circle6,
        },
        {
          circle: circle7,
        },
        {
          circle: circle8,
        },
        {
          circle: circle9,
        },
        {
          circle: circle10,
        },
      ]

      {
        circlesData.map(data => {
          gsap.set(data.circle, {
            xPercent: 0,
            yPercent: 0,
          })
        })
      }

      window.addEventListener('mousemove', animateCircles)

      function animateCircles(e: { clientX: any; clientY: any }) {
        gsap.to(circle1, {
          duration: 0.35,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle2, {
          duration: 0.45,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle3, {
          duration: 0.55,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle4, {
          duration: 0.65,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle5, {
          duration: 0.75,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle6, {
          duration: 0.85,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle7, {
          duration: 0.95,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle8, {
          duration: 1.05,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle9, {
          duration: 1.15,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
        gsap.to(circle10, {
          duration: 1.2,
          delay: 0.02,
          x: e.clientX,
          y: e.clientY,
        })
      }
    }, '#home')

    return () => ctx.revert()
  }, [])
}

export default useXrayAnimation
