import Link from 'next/link'
import classNames from 'ui/utils/helpers/classNames'
import Loading from './Loading'

type ButtonVariant =
  | 'forest'
  | 'green'
  | 'pink'
  | 'mint'
  | 'brown'
  | 'orange'
  | 'white'

const getVariantSpecificButtonProps = (
  variant: ButtonVariant,
): React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
> => {
  switch (variant) {
    case 'forest':
      return {
        className: 'bg-[#223843] py-3 border-0 text-[#E8EFED] hover:bg-lil-green',
      }
    case 'pink':
      return {
        className: 'bg-[#C089AC] py-3 border-0 text-[#E8EFED]',
      }
    case 'mint':
      return {
        className: 'bg-[#E8EFED] py-3 border-0 text-[#223843]',
      }
    case 'brown':
      return {
        className: 'bg-[#D8B4A0] py-3 border-0 text-[#E8EFED]',
      }
    case 'orange':
      return {
        className: 'bg-[#D77610] py-3 border-0 text-[#E8EFED]',
      }
    case 'white':
      return {
        className: 'bg-[#FFFFFF] py-3 border-0 text-[#223843]',
      }
    case 'green':
    default:
      return {
        className: 'bg-[#5D7A89] py-3 border-0 text-[#E8EFED]',
      }
  }
}

interface ButtonProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  isLoading?: boolean
  variant?: ButtonVariant
}

const defaultClassName =
  'flex justify-center w-full font-roundo-medium disabled:bg-gray-400 disabled:hover:brightness-100 disabled:cursor-not-allowed border border-transparent py-2 px-8 text-lg text-white hover:brightness-125'

const Button = ({
  children,
  variant = 'green',
  isLoading = false,
  disabled = false,
  ...props
}: ButtonProps) => {
  const variantProps = getVariantSpecificButtonProps(variant)

  const className = classNames(
    defaultClassName,
    variantProps.className ?? '',
    props.className ?? '',
  )

  return (
    <button {...props} className={className} disabled={disabled}>
      {isLoading && <Loading />}

      {children}
    </button>
  )
}

interface LinkButtonProps extends ButtonProps {
  href: string
  linkProps?: Record<string, any>
  target?: string
}

export const LinkButton = ({
  href,
  linkProps,
  target = '_self',
  ...props
}: LinkButtonProps) => {
  return (
    <Link {...linkProps} href={href} target={target}>
      <Button {...props} />
    </Link>
  )
}

export default Button
