import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'
import { useMovieSearch } from '../hooks/useMovieSearch'
import { posterSrc } from '../api/omdb'
import Loader from './Loader'

const RecentlyUpdated = () => {
  const { data: movies, loading } = useMovieSearch('love', { limit: 6 })
  const navigate = useNavigate()
  const scrollerRef = useRef(null)

  const scrollNext = () => {
    console.log('[RecentlyUpdated] Keyingisi tugmasi bosildi')
    scrollerRef.current?.scrollBy({ left: 220, behavior: 'smooth' })
  }

  return (
    <section className="px-6 md:px-10 py-6">
      <h2 className="mb-4 text-lg font-semibold text-white">Recently Updated</h2>

      {loading ? (
        <Loader label="Yangilanishlar yuklanmoqda..." />
      ) : (
        <div className="flex items-center gap-4">
          <div
            ref={scrollerRef}
            className="flex flex-1 gap-6 overflow-x-auto scrollbar-hide"
          >
            {movies.map((movie) => (
              <button
                key={movie.imdbID}
                onClick={() => {
                  console.log('[RecentlyUpdated] Tanlandi:', movie.Title, movie.imdbID)
                  navigate(`/movie/${movie.imdbID}`)
                }}
                className="flex shrink-0 items-center gap-2.5 text-left"
              >
                <img
                  src={posterSrc(movie.Poster)}
                  alt={movie.Title}
                  className="h-14 w-10 shrink-0 rounded-md object-cover"
                />
                <div className="min-w-0">
                  <p className="w-24 truncate text-xs font-semibold text-white">{movie.Title}</p>
                  <p className="mt-1 truncate text-[10px] capitalize text-gray-500">
                    {movie.Type} • {movie.Year}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={scrollNext}
            className="btn btn-circle border-none bg-gray-200 text-black hover:bg-white shrink-0"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      )}
    </section>
  )
}

export default RecentlyUpdated