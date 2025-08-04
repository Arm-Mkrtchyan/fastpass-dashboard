import { type ReactNode, useEffect } from 'react'
import { LazyMotion, domAnimation, m } from 'framer-motion'
import { dispatchBus } from '@/hooks'

const variants = {
  initial: { opacity: 0, x: 0, y: -5, zIndex: 2 },
  in: { opacity: 1, x: 0, y: 0, zIndex: 2 }
}
const pageTransition = {
  ease: 'linear',
  duration: 0.2
}

export const RouterTransition = (
  {
    children,
    routerName,
  }: {
    children: ReactNode
    routerName: string
  }) => {

  const animationCompleted = () => {
    dispatchBus('scroll-to-top')
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    animationCompleted()
  }, [routerName])

  return (
    <LazyMotion features={ domAnimation }>
      <m.main
        key={ routerName }
        initial="initial"
        animate="in"
        variants={ variants }
        transition={ pageTransition }
        style={ {
          paddingTop: '7.2rem',
          paddingBottom: 0,
          minHeight: '0',
          height: '100%',
          display: 'flex',
          position: "relative"
        } }
      >
        { children }
      </m.main>
    </LazyMotion>
  )
}
