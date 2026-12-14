import React from 'react'
import classNames from 'ui/utils/helpers/classNames'

interface InputProps {
  id: string
  placeholder: string
  value: string
  onChange: (element: string) => void
  autoFocus?: boolean
  required?: boolean
  className?: string
}

const Input = ({
  id,
  placeholder,
  value,
  onChange,
  required = true,
  ...props
}: InputProps) => {
  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = e.target as HTMLInputElement
    onChange(el.value)
  }

  const defaultClassName = 'flex flex-col items-start justify-center w-full'

  const className = classNames(
    defaultClassName,
    props?.className ?? '',
  )

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 font-roundo"
      >
        {placeholder}
      </label>
      <input
        id={id}
        name={id}
        className="block w-full p-4 text-gray-900 placeholder-gray-700 border-black border-solid border-1 leading-2"
        // placeholder={placeholder}
        value={value}
        onChange={handleOnChange}
        {...props}
        required={required}
      />
    </div>
  )
}

export default Input
