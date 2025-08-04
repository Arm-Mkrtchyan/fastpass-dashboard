import { useEffect, useRef } from 'react'

export const useDidUpdate = (callback: () => void, dependencies: any[]) => {
  const hasMounted = useRef<boolean>(false)

  useEffect(() => {
    if (hasMounted.current) {
      callback()
    } else {
      hasMounted.current = true
    }
  }, dependencies)
}
