import { useState, useEffect, useRef, useCallback } from 'react'
import { buildApiUrl } from '../utils'

const useBooks = (topic, search) => {
  const [books, setBooks]     = useState([])
  const [nextUrl, setNextUrl] = useState(null)
  const [loading, setLoading] = useState(false)
  const abortRef              = useRef(null)

  const fetchPage = useCallback(async (url, append = false) => {
    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setLoading(true)
    try {
      const res  = await fetch(url, { signal: controller.signal })
      const data = await res.json()
      setBooks((prev) => append ? [...prev, ...data.results] : data.results)
      setNextUrl(data.next || null)
    } catch (err) {
      if (err.name !== 'AbortError') console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!topic) return
    setBooks([])
    setNextUrl(null)
    fetchPage(buildApiUrl(topic, search), false)
    return () => abortRef.current?.abort()
  }, [topic, search, fetchPage])

  const loadMore = useCallback(() => {
    if (nextUrl && !loading) fetchPage(nextUrl, true)
  }, [nextUrl, loading, fetchPage])

  return { books, loading, loadMore, hasMore: !!nextUrl }
}

export default useBooks