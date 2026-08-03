import { useNavigate } from 'react-router-dom'
import { FiPlay } from 'react-icons/fi'
import { useMovieSearch } from '../hooks/useMovieSearch'
import { posterSrc } from '../api/omdb'
import SectionHeader from './SectionHeader'
import Loader from './Loader'

const Trending = () => {
  const { data: movies, loading, error } = useMovieSearch('fast', { limit: 3 })
  const navigate = useNavigate()

  return (
    <section className="px-6 md:px-10 py-8">
      <SectionHeader eyebrow="Watch Now" title="Trending" />

      {loading && <Loader />}
      {!loading && error && <p className="text-sm text-white/50">Ma'lumot topilmadi.</p>}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {movies.map((movie) => (
            <button
              key={movie.imdbID}
              onClick={() => {
                console.log('[Trending] Karta bosildi:', movie.Title, movie.imdbID)
                navigate(`/movie/${movie.imdbID}`)
              }}
              className="group relative z-0 overflow-hidden rounded-2xl bg-neutral-900 text-left hover:z-10"
            >
              <div className="relative aspect-2/3 overflow-hidden">
                <img
                  src={posterSrc(movie.Poster)}
                  alt={movie.Title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-error/90 text-white transition group-hover:scale-110">
                    <FiPlay />
                  </span>
                </div>
                <span className="badge badge-error badge-sm absolute left-2 top-2 border-none text-white">
                  PLAY
                </span>
                <span className="badge badge-sm absolute right-2 top-2 border-none bg-black/70 text-white">
                  HD
                </span>
              </div>
              <div className="p-3">
                <h3 className="truncate font-semibold text-white">{movie.Title}</h3>
                <p className="text-xs text-gray-400 capitalize">
                  {movie.Type} • {movie.Year}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

export default Trending