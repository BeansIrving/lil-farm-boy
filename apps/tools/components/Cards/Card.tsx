import React from 'react'

interface CardProps {
  children: React.ReactNode
}

const Card = ({ children }: CardProps) => {
  return (
    <div className="p-8 bg-white shadow-md rounded-2xl hover:bg-gray-50">
        {children}
    </div>
  )
}

export default Card
