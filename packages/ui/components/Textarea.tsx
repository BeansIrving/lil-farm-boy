import React from 'react'

interface TextareaProps {
  id: string
  placeholder: string
  value: string
  onChange: React.ChangeEventHandler<HTMLTextAreaElement> | undefined
  height: string
  maxLength?: number
}

const Textarea = ({
  id,
  placeholder,
  value,
  onChange,
  height = '150px',
  maxLength = 200,
}: TextareaProps) => {
  /* const handleOnChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const el = e.target as HTMLTextAreaElement
    onChange(el.value)
  } */

  return (
    <div className="flex flex-col items-start justify-center w-full py-2">
      <label
        htmlFor={id}
        className="mb-2 text-center text-md xl:text-xl font-roundo-medium"
      >
        {placeholder}
      </label>
      <textarea
        id={id}
        name={id}
        className="block w-full p-2 text-lg text-gray-900 align-bottom placeholder-gray-700 bg-transparent border-2 rounded-md leading-2 border-solid border-[#223843]"
        // placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={{ height: height, resize: 'none' }}
        maxLength={maxLength}
        autoFocus
      />
      <span className="text-sm text-right text-gray-600">
        Max: {value.length} / {maxLength}
      </span>
    </div>
  )
}

export default Textarea
