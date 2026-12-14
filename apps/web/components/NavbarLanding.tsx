import Link from 'next/link'
import React, { useEffect, useLayoutEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

import LogoText from 'public/assets/logo-with-text.svg'
import Logo from 'public/assets/logo.svg'
import MenuIcon from 'public/assets/navbar/hamburger-menu.svg'
import MenuDrip from 'public/assets/navbar/menu-drip.svg'
import gsap, { Power4 } from 'gsap'

const NavbarLanding = () => {
  const navigations = [
    { title: 'About', url: '/about', isLive: 1 },
    { title: 'Teams', url: '/teams', isLive: 1 },
    // { title: 'Roadmap', url: '/roadmap', isLive: 0 },
    {
      title: 'Web3 & AI Tools',
      url: 'https://tools.lilfarmboy.xyz/',
      isLive: 0,
    },
    { title: 'Lore', url: '/lore', isLive: 1 },
    { title: 'Blogs', url: 'https://lilfarmboynft.medium.com/', isLive: 1 },
  ]

  const path = usePathname()
  const homePage = '/'

  const [showMenu, setShowMenu] = useState<boolean>(false)

  const hide = 'hidden'
  const show = 'auto'
  const element = '#navbar'

  const close = () => {
    if (element) {
      gsap.fromTo(
        element,
        {
          y: 0,
          opacity: 1,
        },
        {
          y: -1500,
          opacity: 0,
          duration: 1,
          delay: 0,
          ease: Power4.easeOut,
        },
      )
    }

    setTimeout(() => {
      setShowMenu(false)
    }, 300)
  }

  const open = () => {
    gsap.fromTo(
      element,
      {
        y: -1500,
        opacity: 0,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0,
        ease: Power4.easeOut,
      },
    )
  }

  useEffect(() => {
    showMenu
      ? (document.body.style.overflowY = hide)
      : (document.body.style.overflowY = show)
    showMenu ? open() : close()
    showMenu ? menuIcon() : menuOut()
  }, [showMenu])

  const menuIcon = () => {
    gsap.fromTo(
      '#hamburger-menu_svg__line-2',
      {
        opacity: 1,
      },
      {
        opacity: 0,
        duration: 0.8,
        ease: Power4.easeOut,
      },
    )

    gsap.fromTo(
      '#hamburger-menu_svg__line-1',
      {
        y: 0,
        x: 0,
      },
      {
        y: 5,
        x: 5,
        rotation: 35,
        duration: 0.8,
        ease: Power4.easeOut,
      },
    )
    gsap.fromTo(
      '#hamburger-menu_svg__line-3',
      {
        y: 0,
        x: 0,
      },
      {
        y: 6,
        x: 0,
        rotation: -35,
        duration: 0.8,
        ease: Power4.easeOut,
      },
    )
  }

  const menuOut = () => {
    gsap.fromTo(
      '#hamburger-menu_svg__line-2',
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 0.3,
        ease: Power4.easeOut,
      },
    )

    gsap.fromTo(
      '#hamburger-menu_svg__line-1',
      {
        y: 5,
        x: 5,
      },
      {
        y: 0,
        x: 0,
        rotation: 0,
        duration: 0.5,
        ease: Power4.easeOut,
      },
    )

    gsap.fromTo(
      '#hamburger-menu_svg__line-3',
      {
        y: 5,
        x: 0,
      },
      {
        y: 0,
        x: 0,
        rotation: 0,
        duration: 0.5,
        ease: Power4.easeOut,
      },
    )
  }

  return (
    <>
      <nav className="fixed top-0 bg-[#223843] flex justify-start py-3 px-[2rem] lg:px-0 lg:py-0 lg:justify-center items-center w-full  z-[999999999]">
        {path !== homePage ? (
          <Link href="/">
            <Logo className="w-[3rem]" />
          </Link>
        ) : (
          <Link href="/">
            <LogoText className="w-[5rem]" />
          </Link>
        )}
        <ul className="hidden lg:flex flex-row items-end justify-between px-[5rem] w-full max-w-[50rem] ">
          {navigations.map((item, index) => {
            return (
              <Link
                key={index}
                href={item.isLive ? item.url : '#comingsoon'}
                className="uppercase my-2 py-5 font-[RedHatDisplay-Bold] tracking-widest text-white duration-300 hover:text-[#e28f21]"
              >
                {item.title}
                {!item.isLive && (
                  <span className=" inline-block mb-1 py-1 mx-1 px-2 leading-none font-[RedHatDisplay-Regular] text-center text-[11px] whitespace-nowrap font-bold bg-blue-600 text-white rounded">
                    Soon!
                  </span>
                )}
              </Link>
            )
          })}
        </ul>
        <Link href="https://mint.lilfarmboy.xyz/">
          <button className="hidden lg:inline-block nav uppercase my-5 py-2 px-3 bg-[#e28f21] text-[#fffff] font-[RedHatDisplay-Bold] tracking-widest rounded-md duration-300 hover:bg-[#54839e]">
            Mint
          </button>
        </Link>
      </nav>

      <div
        className="fixed top-3 right-0 pr-[2rem] inline-block lg:hidden z-[999999999999]"
        onClick={() => setShowMenu(!showMenu)}
      >
        <MenuIcon className="w-[2rem]" />
      </div>

      {showMenu ? (
        <>
          <div
            className="fixed inset-0 bg-transparent z-[999999999] h-screen w-screen flex items-start pt-[10rem] justify-center lg:p-5 lg:pr-10 menu-transition"
            id="navbar"
          >
            <Link href="/">
              <Logo className="absolute top-0 left-6 mt-4 w-[3rem] z-[2]" />
            </Link>
            <MenuDrip className="absolute top-0 right-0 z-[1]" />
            <ul className="flex flex-col items-end justify-between px-[2rem] max-h-[80vh] w-full z-[2] text-[#fffff]">
              {navigations.map((item, index) => {
                return (
                  <div onClick={() => setShowMenu(false)}>
                    <Link
                      key={index}
                      href={item.isLive ? item.url : '#comingsoon'}
                      className="uppercase py-2 font-[RedHatDisplay-Bold] tracking-widest text-white duration-300 hover:text-[#e28f21]"
                    >
                      {item.title}
                      {!item.isLive && (
                        <p className=" inline-block py-1 px-2 leading-none text-center text-[11px] whitespace-nowrap align-baseline font-bold bg-blue-600 text-white rounded">
                          Soon!
                        </p>
                      )}
                    </Link>
                  </div>
                )
              })}
              {/* <Link href="https://mint.lilfarmboy.xyz/"> */}
              <button
                disabled
                className="uppercase my-5 py-2 px-3 bg-[#e28f21] font-[RedHatDisplay-Bold] text-white tracking-widest rounded-md duration-300 hover:bg-[#54839e]"
              >
                Mint
              </button>
              {/* </Link> */}
            </ul>
          </div>
        </>
      ) : (
        ''
      )}
    </>
  )
}

export default NavbarLanding
