import React from 'react'
import { GENRES } from '../constants'
import fictionIcon from '../icons/fiction.JPG'
import dramaIcon from '../icons/drama.JPG'
import humorIcon from '../icons/humor.JPG'
import politicsIcon from '../icons/politics.JPG'
import philosophyIcon from '../icons/philosopy.JPG'
import historyIcon from '../icons/history.JPG'
import adventureIcon from '../icons/adventure.JPG'

const ICONS = {
  fiction: (
    <img
      src={fictionIcon}
      alt="fiction"
      style={{ width: 28, height: 28 }}
    />
  ),
  drama: (
    <img
      src={dramaIcon}
      alt="drama"
      style={{ width: 28, height: 28 }}
    />
  ),
  humor: (
    <img
      src={humorIcon}
      alt="humor"
      style={{ width: 28, height: 28 }}
    />
  ),
  politics: (
    <img
      src={politicsIcon}
      alt="politics"
      style={{ width: 28, height: 28 }}
    />
  ),
  philosophy: (
    <img
      src={philosophyIcon}
      alt="philosophy"
      style={{ width: 28, height: 28 }}
    />
  ),
  history: (
    <img
      src={historyIcon}
      alt="history"
      style={{ width: 28, height: 28 }}
    />
  ),
  adventure: (
    <img
      src={adventureIcon}
      alt="adventure"
      style={{ width: 28, height: 28 }}
    />
  ),
}

const GenreIcon = ({ topic }) => {
  const icon = ICONS[topic];

  return (
    <div style={{ width: 26, height: 26 }}>
      {icon}
    </div>
  );
};

const HomePage = ({ onSelectGenre }) => (
  <main className="page">
    <h1 className="home-title">Gutenberg<br />Project</h1>
    <p className="home-subtitle">
      A social cataloging website that allows you to freely search its database of books, annotations, and reviews.
    </p>
    <div className="genre-grid">
      {GENRES.map((genre) => (
        <div
          key={genre.topic}
          className="genre-card"
          onClick={() => onSelectGenre(genre)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onSelectGenre(genre)}
        >
          <div className="genre-card-left">
            <GenreIcon topic={genre.topic} />
            <span className="genre-label">{genre.label.toUpperCase()}</span>
          </div>
          <span className="genre-arrow">→</span>
        </div>
      ))}
    </div>
  </main>
)

export default HomePage