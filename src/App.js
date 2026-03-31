import React, { useState } from 'react'
import HomePage from './components/HomePage'
import BooksPage from './components/BooksPage'

const App = () => {
  const [selectedGenre, setSelectedGenre] = useState(null)

  const handleSelectGenre = (genre) => {
    setSelectedGenre(genre)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  const handleBack = () => {
    setSelectedGenre(null)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return selectedGenre
    ? <BooksPage genre={selectedGenre} onBack={handleBack} />
    : <HomePage onSelectGenre={handleSelectGenre} />
}

export default App