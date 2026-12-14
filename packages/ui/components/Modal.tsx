'use client'

import React, { SetStateAction, useEffect, useState } from 'react'
import ReactDOM from 'react-dom'

interface ModalProps {
  children: React.ReactNode
  portalContainer: string
}

const Modal = ({
  portalContainer,
  children,
}: ModalProps): React.ReactPortal => {
  const rootElement = document.getElementById(portalContainer) as HTMLElement

  return ReactDOM.createPortal(
    <React.Fragment>
      <div
        className={`flex items-center z-[1000] justify-center fixed inset-0 m-4`}
      >
        {children}
      </div>
      <div className="fixed inset-0 bg-black/60"></div>
    </React.Fragment>,
    rootElement,
  )
}

export default Modal
