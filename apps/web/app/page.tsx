/* eslint-disable react-hooks/rules-of-hooks */
'use client'

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

import Footer from 'components/Footer'
import OnScrollAnim from 'utils/onscrollanim'
import SectionOnePage from 'components/hero/section-one'
import CotlinHeroPage from 'components/hero/cotlin-page'
import LilPassPage from 'components/hero/lil-pass-page'
import InnovartPage from 'components/hero/innovart-page'
import CotlinSeeYouPage from 'components/hero/cotlin-see-you-page'
import HeroPage from 'components/hero/hero-page'

const App = () => {
  OnScrollAnim()
  gsap.registerPlugin(MotionPathPlugin, ScrollTrigger)

  return (
    <div id="home">
      <HeroPage />

      {/* <div id="element hidden lg:inline-block">
          <Cotlin className="w-[150px] hidden lg:inline-block" />
        </div> */}
      <SectionOnePage />
      <CotlinHeroPage />
      <LilPassPage />
      <InnovartPage />
      <CotlinSeeYouPage />

      <Footer />
    </div>
  )
}

export default App
