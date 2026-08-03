import { useNavigate } from 'react-router-dom'
import { posterSrc } from '../api/omdb'

const MovieCard = ({ movie }) => {
  const navigate = useNavigate()

  const handleOpen = () => {
    console.log('[MovieCard] Karta bosildi:', movie.Title, movie.imdbID)
    navigate(`/movie/${movie.imdbID}`)
  }

  return (
    <button
      onClick={handleOpen}
      className="group relative z-0 w-full text-left rounded-2xl overflow-hidden bg-neutral-900 transition-transform duration-300 hover:z-10 hover:-translate-y-1 focus:outline-none"
    >
      <div className="relative aspect-2/3 overflow-hidden">
        <img
          src={posterSrc(movie.Poster)}
          alt={movie.Title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <span className="badge badge-error badge-sm absolute left-2 top-2 border-none text-white">
          {movie.Type === 'series' ? 'EP1' : 'HD'}
        </span>

        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/90 via-black/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="p-3">
        <h3 className="truncate text-sm font-semibold text-white">{movie.Title}</h3>
        <div className="mt-1.5 flex items-center gap-1.5">
          <span className="badge badge-error badge-xs border-none px-2 py-2 text-[10px] font-semibold text-white">
            HD
          </span>
          <span className="badge badge-outline badge-xs border-error/60 px-2 py-2 text-[10px] font-medium text-gray-300 capitalize">
            {movie.Type === 'series' ? 'Season 1' : movie.Year}
          </span>
        </div>
      </div>
    </button>
  )
}

export default MovieCard