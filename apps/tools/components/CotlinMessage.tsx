import React from 'react'
import Cotlin from 'public/assets/svg/cotlin.svg'
import CotlinModalTail from 'public/assets/svg/cotlin-modal-tail.svg'
import animationData from '../lotties/cotlin-footer.json'

import Lottie, { Options } from 'react-lottie'
import { usePathname } from 'next/navigation'

interface CotlinMessageProps {
  title: string
  description: string
}

const CotlinMessage = ({ description, title }: CotlinMessageProps) => {
  const defaultOptions: Options = {
    loop: true,
    animationData,
    rendererSettings: {
      className: 'ml-0',
    },
    autoplay: true,
  }
  const pathname = usePathname()

  return (
    <div className="relative flex flex-col justify-start">
      <div className="p-3 bg-white rounded-2xl">
        <h1 className="text-[24px] font-bold ">
          {' '}
          {title ? title : pathname === '/profile' ? 'Profile' : "I'm sorry,"}
        </h1>
        <p className="my-4 text-sm font-redhat">
          {description
            ? description
            : pathname === '/profile'
            ? 'This is your wonderful profile. Aha aha aha!'
            : "I don't know what this is yet."}
        </p>
        <CotlinModalTail className="absolute right-14" />
      </div>
      <div className="flex mt-7">
        <Lottie
          options={defaultOptions}
          height={120}
          width={110}
          style={{
            marginLeft: '0px',
          }}
        />
      </div>
    </div>
  )
}

export default CotlinMessage
