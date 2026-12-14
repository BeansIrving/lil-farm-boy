'use client'

import RainbowProvider from '../providers/RainbowProvider'

export interface RootProviderProps {
  children: React.ReactNode
}

export default function RootProvider({ children }: RootProviderProps) {
  return (
      <RainbowProvider>{children}</RainbowProvider>
  )
}
