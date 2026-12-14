import dynamic from 'next/dynamic'

// lottie-web touches `document` at import time, so it must never be loaded
// during server rendering / prerendering.
const Lottie = dynamic(() => import('react-lottie'), { ssr: false })

export default Lottie
