import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Disclosure } from '@headlessui/react'

export const navigations = [
  { title: 'About', url: '/about', isLive: 1 },
  { title: 'Teams', url: '/teams', isLive: 1 },
  { title: 'Web3 & AI Tools', url: '/tools', isLive: 0 },
  { title: 'Lore', url: '/lore', isLive: 0 },
  { title: 'Blogs', url: 'https://lilfarmboynft.medium.com/', isLive: 1 },
]

const NavbarCenterMenu = () => {
  // TODO: Update links
  const socials = [
    {
      image: '/assets/icon-twitter.svg',
      url: 'https://twitter.com/LilFarmBoyNFT',
    },
    {
      image: '/assets/icon-instagram.svg',
      url: 'https://www.instagram.com/LilFarmBoyNFT',
    },
    { image: '/assets/icon-discord.svg', url: '#' },
    // { image: '/assets/icon-medium.svg', url: 'https://lilfarmboynft.medium.com/' },
    { image: '/assets/icon-opensea.svg', url: '#' },
  ]

  return (
    <>
      <div className="fixed z-[999999999] w-full">
        <nav className="container relative flex flex-wrap items-center justify-between p-8 mx-auto lg:justify-between xl:px-0">
          {/* Logo  */}
          <Disclosure>
            {({ open }) => (
              <>
                <div className="flex flex-wrap items-center justify-between w-full lg:w-auto">
                  <Link href="/">
                    <Image
                      src="/assets/logo-with-text.svg"
                      alt="Lil Farm Boy Logo"
                      width={100}
                      height={50}
                    />
                  </Link>

                  <Disclosure.Button
                    aria-label="Toggle Menu"
                    className="px-2 py-1 ml-auto text-gray-500 rounded-md lg:hidden hover:text-indigo-500 focus:text-indigo-500 focus:bg-indigo-100 focus:outline-none dark:text-gray-300 dark:focus:bg-gray-700 dark:focus:text-gray-300"
                  >
                    <svg
                      className="w-6 h-6 fill-current"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      {open && (
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"
                        />
                      )}
                      {!open && (
                        <path
                          fillRule="evenodd"
                          d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
                        />
                      )}
                    </svg>
                  </Disclosure.Button>

                  <Disclosure.Panel className="flex flex-wrap w-full my-5 lg:hidden">
                    <>
                      {navigations.map((item, index) => (
                        <Link
                          key={index}
                          href={item.isLive ? item.url : '#'}
                          className="w-full px-4 py-2 -ml-4 font-black text-white rounded-md font-roundo dark:text-gray-300 hover:text-lil-green focus:text-lil-green focus:bg-lil-green focus:outline-none"
                        >
                          {item.title}
                          {!item.isLive && (
                            <span className="absolute inline-block py-1.5 px-2.5 leading-none text-center whitespace-nowrap align-baseline font-bold bg-blue-600 text-white rounded">
                              Soon!
                            </span>
                          )}
                        </Link>
                      ))}
                      <div className="items-start justify-start hidden lg:flex">
                        <ul className="flex items-start justify-start flex-1 list-reset lg:flex">
                          {socials.map((social, index) => (
                            <li className="flex items-start" key={index}>
                              <Link
                                href={social.url}
                                target="_blank"
                                className=" md:ml-4"
                              >
                                <Image
                                  src={social.image}
                                  alt={'Image'}
                                  width={32}
                                  height={32}
                                  className="w-12 p-3 rounded-full bg-[#4BA194] hover:bg-lil-orange"
                                />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  </Disclosure.Panel>
                </div>
              </>
            )}
          </Disclosure>

          {/* menu  */}
          <div className="hidden text-center lg:flex lg:items-center">
            <ul className="items-center justify-end flex-1 pt-6 lg:pt-0 list-reset lg:flex">
              {navigations.map((menu, index) => (
                <li className="mr-3 nav__item" key={index}>
                  <Link
                    href={menu.isLive ? menu.url : '#'}
                    className="inline-block px-6 py-2 text-2xl font-bold text-white no-underline rounded-md text-shadow-lg shadow-black font-roundo hover:text-lil-orange focus:text-lil-orange focus:outline-none"
                  >
                    {menu.title}
                    {!menu.isLive && (
                      <span className="absolute mt-[-10px] ml-[-12px] inline-block py-1 mx-2 px-2 leading-none text-center whitespace-nowrap align-baseline text-[10px] font-bold bg-lil-pink text-white rounded">
                        Soon!
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="items-start justify-start hidden lg:flex">
            <ul className="flex items-start justify-start flex-1 list-reset lg:flex">
              {socials.map((social, index) => (
                <li className="flex items-start" key={index}>
                  <Link href={social.url} target="_blank" className=" md:ml-4">
                    <Image
                      src={social.image}
                      alt={social.url}
                      width={32}
                      height={32}
                      className="w-12 p-3 rounded-full bg-[#5785A1] hover:bg-lil-orange"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </>
  )
}

export default NavbarCenterMenu
