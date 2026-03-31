import React, { useState, useEffect, useCallback } from 'react'
import useBooks from '../hooks/useBooks'
import useDebounce from '../hooks/useDebounce'
import useInfiniteScroll from '../hooks/useInfiniteScroll'
import { getCoverUrl, getAuthorNames, getBookUrl } from '../utils'

const FALLBACK_COVER =
  `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 114 162">` +
  `<rect width="114" height="162" fill="%23F0F0F6"/>` +
  `<text x="57" y="85" text-anchor="middle" font-size="11" fill="%23A0A0A0" font-family="sans-serif">No Cover</text>` +
  `</svg>`

/*** Alert ***/
const Alert = ({ onClose }) => (
  <div className="alert-overlay" onClick={onClose}>
    <div className="alert-box" onClick={(e) => e.stopPropagation()}>
      <p>No viewable version available</p>
      <button className="alert-ok" onClick={onClose}>OK</button>
    </div>
  </div>
)

/*** BookCard ***/
const BookCard = ({ book, onAlert }) => {
  const [imgSrc, setImgSrc] = useState(getCoverUrl(book))

  const handleClick = () => {
    const url = getBookUrl(book)
    url ? window.open(url, '_blank', 'noopener,noreferrer') : onAlert()
  }

  return (
    <div
      className="book-card"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <img
        className="book-cover"
        src={imgSrc}
        alt={book.title}
        loading="lazy"
        onError={() => setImgSrc(FALLBACK_COVER)}
      />
      <p className="book-name">{book.title}</p>
      <p className="book-author">{getAuthorNames(book.authors)}</p>
    </div>
  )
}

/*** BooksPage ***/
const BooksPage = ({ genre, onBack }) => {
  const [searchInput, setSearchInput]   = useState('')
  const [alertVisible, setAlertVisible] = useState(false)

  const debouncedSearch = useDebounce(searchInput, 400)
  const { books, loading, hasMore, loadMore } = useBooks(genre.topic, debouncedSearch)

  useEffect(() => { setSearchInput('') }, [genre.topic])

  const handleLoadMore = useCallback(() => {
    if (hasMore && !loading) loadMore()
  }, [hasMore, loading, loadMore])

  useInfiniteScroll(handleLoadMore)

  return (
    <main className="page books-page">

      {/* Header */}
      <div className="books-header">
        <button className="back-btn" onClick={onBack} aria-label="Go back">←</button>
        <h2 className="books-title">{genre.label}</h2>
      </div>

      {/* Search */}
      <div className="search-wrap">
        <span className="search-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="#A0A0A0" strokeWidth="2"/>
            <path d="M20 20l-3.5-3.5" stroke="#A0A0A0" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </span>
        <input
          className="search-input"
          type="text"
          placeholder="Search"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          autoComplete="off"
        />
        {searchInput && (
          <button className="clear-btn" onClick={() => setSearchInput('')}>✕</button>
        )}
      </div>

      {/* Book grid */}
      <div className="book-grid">
        {books.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onAlert={() => setAlertVisible(true)}
          />
        ))}

        {loading && (
          <div className="spinner-wrap">
            <div className="spinner" />
          </div>
        )}

        {!loading && books.length === 0 && (
          <p className="no-results">No books found.</p>
        )}
      </div>

      {alertVisible && <Alert onClose={() => setAlertVisible(false)} />}

    </main>
  )
}

export default BooksPage