import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiPlay, FiClock, FiStar, FiCalendar, FiPlus } from 'react-icons/fi'
import { useMoviesByIds } from '../hooks/useMoviesByIds'
import Loader from './Loader'

const HERO_IDS = ['tt1630029', 'tt6723592', 'tt1375666', 'tt0816692']
const AUTOPLAY_MS = 6000

const Hero = () => {
  const heroIds = useMemo(() => HERO_IDS, [])
  const { data: movies, loading } = useMoviesByIds(heroIds)
  const [active, setActive] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    if (movies.length < 2) return
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % movies.length)
    }, AUTOPLAY_MS)
    return () => clearInterval(timer)
  }, [movies.length])

  if (loading) {
    return (
      <div className="flex h-125 w-full items-center justify-center bg-neutral-950">
        <Loader label="Banner yuklanmoqda..." />
      </div>
    )
  }

  const movie = movies[active]
  if (!movie) return null

  const genres = movie.Genre && movie.Genre !== 'N/A' ? movie.Genre.split(', ') : []
  const backdrop = movie.Poster !== 'N/A' ? movie.Poster : null

  return (
    <div className="relative flex h-140 md:h-162.5 w-full items-end overflow-hidden bg-neutral-950">
      {backdrop && (
        <img
          src={backdrop}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover object-top blur-2xl opacity-40"
        />
      )}

      <div className="absolute inset-0 bg-linear-to-t from-black via-black/70 to-black/30" />
      <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/20 to-transparent" />
      {backdrop && (
        <img
          src={backdrop}
          alt={movie.Title}
          className="absolute bottom-0 right-6 hidden h-[85%] w-auto rounded-t-2xl object-contain shadow-2xl sm:block md:right-16"
        />
      )}

      <div className="relative z-10 max-w-2xl px-6 md:px-10 pb-14 md:pb-16">
        <h1 className="mb-4 text-3xl md:text-5xl font-bold text-white">{movie.Title}</h1>

        <div className="mb-4 flex flex-wrap items-center gap-3">
          {genres.slice(0, 3).map((g) => (
            <span
              key={g}
              className="rounded-full bg-white/90 px-4 py-1 text-sm font-semibold text-black"
            >
              {g}
            </span>
          ))}

          <span className="ml-2 flex items-center gap-1 text-sm text-white">
            <FiCalendar /> {movie.Year}
          </span>
          <span className="flex items-center gap-1 text-sm text-white">
            <FiClock /> {movie.Runtime}
          </span>
          <span className="flex items-center gap-1 text-sm text-yellow-400">
            <FiStar /> {movie.imdbRating}
          </span>
        </div>

        <p className="mb-8 line-clamp-3 leading-relaxed text-gray-300">{movie.Plot}</p>

        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={() => {
              console.log('[Hero] Watch Now bosildi:', movie.Title, movie.imdbID)
              navigate(`/movie/${movie.imdbID}`)
            }}
            className="btn btn-error rounded-full border-none px-6 text-white font-semibold gap-2"
          >
            Watch Now <FiPlay />
          </button>
          <button
            onClick={() => console.log('[Hero] Watch Later bosildi:', movie.Title, movie.imdbID)}
            className="btn rounded-full border border-error bg-transparent px-6 text-white font-semibold gap-2 hover:bg-error/10"
          >
            Watch Later <FiPlus />
          </button>
        </div>

        <div className="mt-8 flex gap-2">
          {movies.map((m, i) => (
            <button
              key={m.imdbID}
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? 'w-6 bg-error' : 'w-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero