import React from 'react'

import SeparateTop from 'public/assets/about/separator-wavy-bot.svg'
import FAQ from 'public/assets/about/faq-section/faq-texts.svg'

const faqData = [
  {
    id: 1,
    title: 'What chain will the Lil Farm Boy NFTs be on?',
    description: 'Ethereum using the ERC-721A token standard',
    order: 'first',
  },
  {
    id: 2,
    title: 'How many traits in total do the NFTs have?',
    description: 'There are 300+ traits waiting to be discovered!',
    order: 'first',
  },
  {
    id: 3,
    title: 'Who owns the IP of the Lil Farm Boy NFTs?',
    description:
      'We decided to give the owner of the NFT their IP rights for them to have freedom over their digital asset and be able to create more exciting pieces and merchandise with it.',
    order: 'first',
  },
  {
    id: 4,
    title: 'What is the supply of the NFTs?',
    description: '5,999 uniquely generated NFTs',
    order: 'second',
  },
  {
    id: 5,
    title: 'How much is the mint price?',
    description: 'WL - 0.022 ETH | Public - 0.029 ETH',
    order: 'second',
  },
  {
    id: 6,
    title: 'When is the mint date?',
    description: 'OG Lil Pass - March 21, 10pm UTC | Whitelist - March 22, 1am UTC | Public - March 22, 5am UTC',
    order: 'second',
  },
]

const mintingPhases = [
  {
    id: 1,
    description: 'Team mint — team and treasury',
  },
  {
    id: 2,
    description:
      'OG Farmer — OG roles for Honest Farmer Club NFT holders; Max 5 mints per wallet',
  },
  {
    id: 3,
    description: 'OG Lil Pass — 2 guaranteed free mints',
  },
  {
    id: 4,
    description: 'Whitelist — Max 5 mints per wallet',
  },
  {
    id: 5,
    description: 'Public — Max 5 mints per wallet',
  },
]

const FAQPage = () => {
  return (
    <div
      className={`relative h-[auto] py-[10rem] lg:py-0 lg:h-[130vh] md:bg-[url("/assets/about/faq-section/faq-bg.webp")] bg-opacity-[50%] bg-cover bg-bottom w-screen gap-5 -z-[1]`}
    >
      {/* <SeparateTop className="absolute -top-1 md:-left-0 w-[105vw] z-[99999] " /> */}
      <FAQ className="w-[5rem] z-[9999] faq-position hidden 2xl:inline-block" />

      <div className="text-[#223843] max-w-[65rem]  px-[2rem] md:px-[5rem] lg:px-[5rem] 2xl:mx-[15rem] w-full h-full flex flex-col justify-center">
        <h1 className="font-[Roundo-Bold] inline-block 2xl:hidden text-5xl mb-5">
          FAQ
        </h1>
        <div className="flex flex-col lg:flex-row justify-between items-start gap-10">
          <div className="flex flex-col max-w-[30rem]">
            {faqData
              .filter(dataFilter => dataFilter.order === 'first')
              .map(data => {
                return (
                  <>
                    <h1 className="font-[Roundo-Bold] text-xl">{data.title}</h1>
                    <p className="font-[Roundo-Regular] text-lg mb-5">
                      {data.description}
                    </p>
                  </>
                )
              })}
            <h1 className="font-[Roundo-Bold] text-xl">
              There will be 5 phases
            </h1>
            {mintingPhases.map(data => {
              return (
                <p className="font-[Roundo-Regular] text-lg">
                  {data.description}
                </p>
              )
            })}
          </div>

          <div className="flex flex-col ">
            {faqData
              .filter(dataFilter => dataFilter.order === 'second')
              .map(data => {
                return (
                  <>
                    <h1 className="font-[Roundo-Bold] text-xl">{data.title}</h1>
                    <p className="font-[Roundo-Regular] text-lg mb-5">
                      {data.description}
                    </p>
                  </>
                )
              })}
          </div>
          {/* <h1 className="text-[#223843]">asdasd</h1>
        <h1 className="text-[#223843]">asdasd</h1> */}
        </div>
      </div>
    </div>
  )
}

export default FAQPage
