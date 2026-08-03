import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import { searchMovies, posterSrc } from '../api/omdb'

const SearchBar = () => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const boxRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) {
        setShowResults(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      setResults([])
      setShowResults(false)
      return
    }

    setLoading(true)
    const timer = setTimeout(() => {
      console.log('[SearchBar] OMDB API ga so\'rov:', trimmed)
      searchMovies(trimmed)
        .then((list) => {
          setResults(list)
          setShowResults(true)
        })
        .catch(() => setResults([]))
        .finally(() => setLoading(false))
    }, 450)

    return () => clearTimeout(timer)
  }, [query])

  const handleSelect = (id, title) => {
    console.log('[SearchBar] Qidiruv natijasi tanlandi:', title, id)
    navigate(`/movie/${id}`)
    setQuery('')
    setShowResults(false)
  }

  return (
    <div ref={boxRef} className="relative w-full">
      <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm border border-transparent focus-within:border-error/60">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setShowResults(true)}
          placeholder="Search movies......."
          className="w-full min-w-0 bg-transparent text-sm text-black outline-none placeholder:text-gray-400"
        />
        {loading ? (
          <span className="loading loading-spinner loading-xs text-gray-400" />
        ) : (
          <FiSearch className="text-gray-400" />
        )}
      </label>

      {showResults && results.length > 0 && (
        <div className="absolute top-full mt-2 max-h-96 w-full overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-xl z-50">
          {results.map((movie) => (
            <div
              key={movie.imdbID}
              onClick={() => handleSelect(movie.imdbID, movie.Title)}
              className="flex cursor-pointer items-center gap-3 p-3 transition hover:bg-gray-100"
            >
              <img
                src={posterSrc(movie.Poster)}
                alt={movie.Title}
                className="h-14 w-10 rounded object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-black">{movie.Title}</p>
                <p className="text-xs text-gray-500">
                  {movie.Year} • {movie.Type}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SearchBar
