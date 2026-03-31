import { useEffect } from 'react'

const useInfiniteScroll = (callback, threshold = 400) => {
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY + window.innerHeight >= document.body.scrollHeight - threshold) {
        callback()
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [callback, threshold])
}

export default useInfiniteScroll