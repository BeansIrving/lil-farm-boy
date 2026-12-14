import React from 'react'

interface POFCardProps {
  symbol: React.ReactNode
  title: string
  value: number
}

const POFCard = ({ symbol, title, value }: POFCardProps) => {
  return (
    <div className="p-4 bg-white rounded-2xl shadow-md min-w-[12rem]">
      <div className="flex items-center space-x-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-full">
            {symbol}
          </div>
        <div>
          <div className="text-gray-400">{title}</div>
          <div className="text-xl font-bold text-gray-900">{value.toLocaleString()}</div>
        </div>
      </div>
    </div>
  )
}

export default POFCard
