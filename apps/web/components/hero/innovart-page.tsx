import React from 'react'

import SeparateBot from 'public/assets/separator-wavy-top.svg'
import SeparateTop from 'public/assets/separator-wavy-bot.svg'

import InnovartDescription from 'public/assets/innovart-section/innovart-texts.svg'
import InnovartDescriptionMobile from 'public/assets/innovart-section/innovart-text-mobile.svg'

const InnovartPage = () => {
  return (
    <section
      className={`relative h-[130vh] md:h-[100vh] bg-fixed flex flex-col lg:flex-row items-center justify-center bg-[url("/assets/innovart-section/innovart-bg.webp")] bg-cover bg-top w-auto gap-5`}
      id="section-4"
      data-x="0"
    >
      <SeparateTop className="absolute top-0 md:-left-5 w-[105vw]" />
      <SeparateBot className="absolute -bottom-1 md:-left-5 w-[105vw]" />

      <div className="px-5">
        <InnovartDescription className="w-[250px] hidden sm:w-[30rem] lg:w-[30rem] lg:inline-block" />
        <InnovartDescriptionMobile className="w-[250px] sm:w-[30rem] inline-block lg:hidden" />
      </div>
    </section>
  )
}

export default InnovartPage
