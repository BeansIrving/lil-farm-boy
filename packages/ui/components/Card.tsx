import React from 'react'
import { twMerge } from 'tailwind-merge'

type CardVariant =
  | 'forest'
  | 'green'
  | 'pink'
  | 'mint'
  | 'brown'
  | 'orange'
  | 'white'
  | 'transparent'

const getVariantSpecificCardProps = (variant: CardVariant) => {
  switch (variant) {
    case 'forest':
      return {
        className: 'bg-[#223843] border-0 text-[#E8EFED] shadow-xl',
      }
    case 'pink':
      return {
        className: 'bg-[#C089AC] border-0 text-[#E8EFED] shadow-xl',
      }
    case 'mint':
      return {
        className: 'bg-[#E8EFED] border-0 text-[#223843] shadow-xl',
      }
    case 'brown':
      return {
        className: 'bg-[#D8B4A0] border-0 text-[#E8EFED] shadow-xl',
      }
    case 'orange':
      return {
        className: 'bg-[#D77610] border-0 text-[#E8EFED] shadow-xl',
      }
    case 'white':
      return {
        className: 'bg-[#FFFFFF] border-0 text-[#223843] shadow-xl',
      }
    case 'transparent':
      return {
        className: 'bg-[transparent] border-0 text-[#223843] ',
      }
    case 'green':
    default:
      return {
        className: 'bg-[#5D7A89] border-0 text-[#E8EFED] shadow-xl',
      }
  }
}

interface CardProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLDivElement>,
    HTMLDivElement
  > {
  variant?: CardVariant
  className?: string
}

const Card = ({
  children,
  variant = 'green',
  className: propClassName,
  ...props
}: CardProps) => {
  const variantProps = getVariantSpecificCardProps(variant)
  const defaultClassName =
    'flex flex-col items-center justify-start w-full h-full overflow-hidden px-16 lg:py-8 lg:px-24 2xl:px-20 py-6 2xl:py-10'

  return (
    <div
      className={twMerge(
        defaultClassName,
        variantProps.className ?? '',
        propClassName ?? '',
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
