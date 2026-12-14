import React from 'react'

interface ContainerProps {
  title: string
  children: React.ReactNode
}

const Container = ({ title, children }: ContainerProps) => {
  return (
    <div className="flex flex-col h-full gap-6 pr-8">
      <h1 className="text-4xl font-black">{title}</h1>

      <div className="w-full p-6 bg-white shadow-md rounded-2xl">
        <div className="mx-auto">{children}</div>
      </div>
    </div>
  )
}

export default Container
