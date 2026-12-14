'use client'

import RootProvider from './providers'
import './globals.css'
import { Navbar } from 'components'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useLayoutEffect } from 'react'
import { gsap, Power1 } from 'gsap'
import { usePathname } from 'next/navigation'
import Footer from 'components/Footer'
import NavbarLanding from 'components/NavbarLanding'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const path = usePathname()
  const homePage = '/'

  gsap.config({
    nullTargetWarn: false,
    // trialWarn: false,
  })

  useLayoutEffect(() => {
    const cotlin = '#cotlin'

    let ctx = gsap.context(() => {
      gsap.to(cotlin, {
        y: 15,
        duration: 1.5,
        yoyo: true,
        ease: Power1.easeInOut,
        repeat: Infinity,
      })
    }, '#main')

    return () => ctx.revert()
  }, [])

  return (
    <html lang="en">
      {/*
        <head /> will contain the components returned by the nearest parent
        head.tsx. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head />
      <body className="text-black">
        <RootProvider>
          {/* <Navbar /> */}
          <NavbarLanding />
          {children}
          {/* {path === homePage && <Footer />} */}
          <Footer />
          {/* <Link
              href="#"
              id="cotlin"
              className="fixed bottom-0 right-0 m-10 hover:brightness-120"
            >
              <Image
                src="/assets/Cotlin-left.png"
                alt="Cotlin"
                width={160}
                height={160}
                className="hover:brightness-120 "
              />
            </Link> */}
        </RootProvider>
      </body>
    </html>
  )
}
