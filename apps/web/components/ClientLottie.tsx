import dynamic from 'next/dynamic'
import type { LottieProps } from 'react-lottie'

// lottie-web touches `document` at import time, so it must never be loaded
// during server rendering / prerendering.
const LazyLottie = dynamic(() => import('react-lottie'), { ssr: false })

// next/dynamic wraps the component in React.lazy. React 18 does not apply a
// lazy class component's defaultProps when it calls componentWillUnmount, so
// react-lottie would see `eventListeners` as undefined and crash on
// `.forEach`. Pass every default explicitly so the props are always complete.
const ClientLottie = ({
  eventListeners = [],
  isStopped = false,
  isPaused = false,
  speed = 1,
  ariaRole = 'button',
  ariaLabel = 'animation',
  isClickToPauseDisabled = false,
  title = '',
  ...rest
}: LottieProps) => (
  <LazyLottie
    eventListeners={eventListeners}
    isStopped={isStopped}
    isPaused={isPaused}
    speed={speed}
    ariaRole={ariaRole}
    ariaLabel={ariaLabel}
    isClickToPauseDisabled={isClickToPauseDisabled}
    title={title}
    {...rest}
  />
)

export default ClientLottie
