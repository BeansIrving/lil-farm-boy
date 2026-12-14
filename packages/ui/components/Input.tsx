import React from 'react'
import classNames from 'ui/utils/helpers/classNames'

interface InputProps {
  id: string
  placeholder: string
  value: string
  onChange: React.ChangeEventHandler<HTMLInputElement> | undefined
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
  /*  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const el = e.target as HTMLInputElement
    onChange(el.value)
  }
 */
  const defaultClassName = 'flex flex-col items-start justify-center w-full'

  const className = classNames(defaultClassName, props?.className ?? '')

  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 text-md xl:text-xl font-roundo-medium"
      >
        {placeholder}
      </label>
      <input
        id={id}
        name={id}
        className="block w-full p-2 text-lg text-gray-900 placeholder-gray-700 bg-transparent border-b-2 border-transparent leading-2 border-b-solid border-b-[#223843]"
        // placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...props}
        required={required}
      />
    </div>
  )
}

export default Input
