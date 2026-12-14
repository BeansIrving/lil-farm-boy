import React from 'react'

import Cotlin from 'public/assets/cotlin-section/cotlin-emotions.svg'
import SeeYou from 'public/assets/footer-section/see-you.svg'
import Lottie from 'components/ClientLottie'
import AnimationData from 'public/lotties/cotlin-footer.json'

const CotlinSeeYouPage = () => {
  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: AnimationData,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  }

  return (
    <section
      className={`relative h-[100vh] flex flex-col lg:flex-row items-center justify-center bg-[#e3ebea] bg-cover bg-center w-full gap-5   z-[3]`}
      id="section-5"
      data-x="0"
    >
      <div className="flex flex-col md:flex-row items-center justify-center max-w-[80rem] w-screen">
        <div className="px-5">
          <Lottie
            options={defaultOptions}
            height={500}
            width={500}
            isClickToPauseDisabled={true}
          />
        </div>

        <div className="px-5">
          <SeeYou className="w-[250px] sm:w-[15rem] md:w-[20rem] xl:w-[40rem]" />
        </div>
      </div>
    </section>
  )
}

export default CotlinSeeYouPage
