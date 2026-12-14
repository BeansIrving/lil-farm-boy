import Link from 'next/link'
import React from 'react'
import Image from 'next/image'

const Footer = () => {
  return (
    <footer className="relative grid justify-center grid-cols-1 py-12 text-white bg-lil-green px-80 lg:grid-cols-6">
      <div className="flex flex-col col-span-4 gap-8">
        <span>Copyright &#169; The Howdy Studios, Inc.</span>
        <div className="flex items-start gap-6">
          <Link href="/">
            <Image
              src="/assets/logo-with-text.svg"
              alt="Lil Farm Boy Logo"
              width={100}
              height={50}
            />
          </Link>
          <Link href="https://thehowdystudios.com" target={'_blank'}>
            <Image
              src="/assets/ths-logo.png"
              alt="The Howdy Studios Logo"
              width={100}
              height={50}
            />
          </Link>
          <Link href="https://twitter.com/LevelArtNFT" target={'_blank'}>
            <Image
              src="/assets/levelart-logo.png"
              alt="Level Art Logo"
              width={100}
              height={50}
            />
          </Link>
        </div>
      </div>

      <div className="flex flex-col">
        <Link key={'home'} href="/">
          Home
        </Link>
       {/*  {navigations.map(nav => (
          <Link key={nav.title} href={nav.url}>
            {nav.title}
          </Link>
        ))} */}
      </div>

      <div className="flex flex-col">
        <Link key={'terms'} href="/terms">
          Terms &amp; Conditions
        </Link>
        <Link key={'privacy-policy'} href="/privacy">
          Privacy Policy
        </Link>
      </div>
    </footer>
  )
}

export default Footer
