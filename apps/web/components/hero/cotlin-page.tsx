import React from 'react'

import SeparateBot from 'public/assets/separator-wavy-top.svg'
import SeparateTop from 'public/assets/separator-wavy-bot.svg'

import Cotlin from 'public/assets/cotlin-section/cotlin-emotions.svg'
import CotlinDescription from 'public/assets/cotlin-section/who-is-cotlin-description.svg'
import CotlinDescriptionMobile from 'public/assets/cotlin-section/who-is-cotlin-mobile.svg'

import Lottie from 'components/ClientLottie'
import animData from 'public/lotties/cotlin-all-emotions.json'

const CotlinHeroPage = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animData,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  }
  return (
    <section
      className={`relative h-[130vh] md:h-[130vh] w-auto flex flex-col lg:flex-row items-center justify-center bg-[url("/assets/cotlin-section/who-is-cotlin-bg.webp")] bg-fixed bg-cover bg-center gap-5 z-[3]`}
      id="section-2"
      data-x="15"
    >
      <SeparateTop className="absolute top-0 md:-left-5 w-[105vw]" />
      <SeparateBot className="absolute -bottom-1 md:-left-5 w-[105vw]" />
      <div className="px-5">
        <Lottie
          options={defaultOptions}
          height={600}
          width={600}
          isClickToPauseDisabled={true}
        />
      </div>
      <div className="px-5">
        <CotlinDescription className="w-[250px] hidden sm:w-[30rem] lg:w-[30rem] lg:inline-block" />
        <CotlinDescriptionMobile className="w-[250px] sm:w-[30rem] inline-block lg:hidden" />
      </div>
    </section>
  )
}

export default CotlinHeroPage
