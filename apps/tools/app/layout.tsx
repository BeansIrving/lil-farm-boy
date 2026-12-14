'use client'
import RootProvider from './providers'
import './globals.css'
import { Sidebar } from 'components'
import { usePathname, useRouter } from 'next/navigation'
import { Suspense, useState } from 'react'
import { useWindowSize } from 'react-use'
import BurgerMenu from '/public/assets/svg/burger.svg'
import Navbar from 'components/Navbar'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const { width } = useWindowSize()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const regex = /[a-z]/i

  if (
    regex.test(pathname ?? '') &&
    pathname !== '/profile' &&
    pathname !== '/engage-to-earn'
  ) {
    router.push('/')
  }

  return (
    <html lang="en">
      {/*
        <head /> will contain the components returned by the nearest parent
        head.tsx. Find out more at https://beta.nextjs.org/docs/api-reference/file-conventions/head
      */}
      <head />
      <body>
        <RootProvider>
          <div className="flex flex-col min-h-screen text-black ">
            <div className="flex flex-1">
              <BurgerMenu
                className="absolute top-0 left-0 w-8 h-8 m-4 text-gray-800 cursor-pointer md:hidden"
                onClick={() => setSidebarOpen(true)}
              />

              <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
              />
              <main
                className={`${
                  sidebarOpen && width <= 768 ? ' fixed ' : 'block'
                } flex-1 overflow-y-auto`}
              >
                <div className="px-4 sm:px-6">
                  <Navbar />
                  {children}
                </div>
              </main>
            </div>
          </div>
          <div id="modal-root" />
        </RootProvider>
      </body>
    </html>
  )
}
