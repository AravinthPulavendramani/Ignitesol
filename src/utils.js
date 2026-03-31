import { BASE_API_URL } from './constants'

export const buildApiUrl = (topic, search = '') => {
  const params = new URLSearchParams()
  params.set('mime_type', 'image/')
  params.set('topic', topic)
  if (search.trim()) params.set('search', search.trim())
  return `${BASE_API_URL}/books?${params.toString()}`
}

export const getBookUrl = (book) => {
  const formats = book.formats || {}

  const pick = (mime) => {
    const url = formats[mime]
    return url && !url.endsWith('.zip') ? url : null
  }

  const htmlVariant = Object.entries(formats)
    .find(([mime, url]) => mime.startsWith('text/html') && !url.endsWith('.zip'))?.[1] ?? null

  const txtVariant = Object.entries(formats)
    .find(([mime, url]) => mime.startsWith('text/plain') && !url.endsWith('.zip'))?.[1] ?? null

  return (
    pick('text/html') ||
    htmlVariant ||
    pick('application/pdf') ||
    pick('text/plain') ||
    txtVariant ||
    null
  )
}

export const getCoverUrl = (book) => {
  const f = book.formats || {}
  return f['image/jpeg'] || f['image/png'] || f['image/gif'] || null
}

export const getAuthorNames = (authors = []) => {
  if (!authors?.length) return 'Unknown Author'
  return authors.map((a) => a.name.split(',').reverse().join(' ').trim()).join(', ')
}