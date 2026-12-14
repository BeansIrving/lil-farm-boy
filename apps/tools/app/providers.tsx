'use client'

import RainbowProvider from '../providers/RainbowProvider'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import { ApolloProvider } from "@apollo/client"
import { useApollo } from "utils/apolloClient"

export interface RootProviderProps {
  children: React.ReactNode
}

export default function RootProvider({ children }: RootProviderProps) {
  const queryClient = new QueryClient()

  const ReactQueryDevtoolsProduction = React.lazy(() =>
    import('@tanstack/react-query-devtools/build/lib/index.prod.js').then(
      d => ({
        default: d.ReactQueryDevtools,
      }),
    ),
  )

  const [showDevtools, setShowDevtools] = React.useState(false)
  const apolloClient = useApollo(children)

  React.useEffect(() => {
    // @ts-ignore
    window.toggleDevtools = () => setShowDevtools(old => !old)
  }, [])

  return (
    <RainbowProvider>
      <ApolloProvider client={apolloClient}>
      <QueryClientProvider client={queryClient}>
        {children}
        <ReactQueryDevtools initialIsOpen />
        {showDevtools && (
          <React.Suspense fallback={null}>
            <ReactQueryDevtoolsProduction />
          </React.Suspense>
        )}
      </QueryClientProvider>
      </ApolloProvider>
    </RainbowProvider>
  )
}
