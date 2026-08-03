import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiStar, FiPlay, FiPlus, FiVolume2, FiMaximize, FiCalendar, FiClock } from 'react-icons/fi'
import { getMovieById, posterSrc } from '../api/omdb'
import EpisodeList from './EpisodeList'
import MovieGridSection from './MovieGridSection'
import CommentSection from './CommentSection'
import Loader from './Loader'

const MovieInfo = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setMovie(null)
    setError(null)

    getMovieById(id)
      .then((data) => {
        if (active) setMovie(data)
      })
      .catch((err) => {
        if (active) setError(err.message)
      })

    return () => {
      active = false
    }
  }, [id])

  if (error) {
    return (
      <div className="px-6 md:px-10 py-16 text-center">
        <p className="mb-4 text-white/70">Film topilmadi: {error}</p>
        <button onClick={() => navigate('/')} className="btn btn-error text-white rounded-full">
          Bosh sahifaga qaytish
        </button>
      </div>
    )
  }

  if (!movie) return <Loader label="Film ma'lumotlari yuklanmoqda..." />

  const genres = movie.Genre && movie.Genre !== 'N/A' ? movie.Genre.split(', ') : []
  const isSeries = movie.Type === 'series'
  const backdrop = posterSrc(movie.Poster)

  return (
    <div className="pb-16">
        <div className="relative w-full aspect-video bg-black overflow-hidden">
        <img
          src={backdrop}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-110 object-cover object-top blur-2xl opacity-40"
        />
        
        <img
          src={backdrop}
          alt={movie.Title}
          className="absolute inset-0 m-auto h-full w-auto object-contain"
        />
        <button
          onClick={() => {
            console.log('[MovieInfo] Orqaga qaytish bosildi')
            navigate(-1)
          }}
          className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-sm text-white hover:bg-black/80"
        >
          <FiArrowLeft /> Orqaga
        </button>

        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => console.log('[MovieInfo] Video pleyer play bosildi:', movie.Title)}
            className="grid h-16 w-16 place-items-center rounded-full bg-error/90 text-white text-2xl transition hover:scale-110"
          >
            <FiPlay />
          </button>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-black/90 to-transparent px-4 py-3">
          <span className="text-xs text-white/70">00:00</span>
          <progress className="progress progress-error w-full" value={0} max="100" />
          <span className="text-xs text-white/70">{movie.Runtime}</span>
          <FiVolume2 className="text-white/80" />
          <FiMaximize className="text-white/80" />
        </div>
      </div>

      <div className="px-6 md:px-10 py-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          <img
            src={backdrop}
            alt={movie.Title}
            className="w-40 md:w-56 shrink-0 rounded-2xl object-cover self-start"
          />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <h1 className="text-3xl md:text-4xl font-bold text-white">{movie.Title}</h1>
              <button
                onClick={() => console.log('[MovieInfo] Add to Watchlist bosildi:', movie.Title, movie.imdbID)}
                className="btn btn-error rounded-full border-none text-white font-semibold gap-2"
              >
                <FiPlus /> Add to Watchlist
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {genres.map((g) => (
                <span key={g} className="rounded-full bg-white/90 px-4 py-1 text-sm font-semibold text-black">
                  {g}
                </span>
              ))}
              <span className="ml-1 flex items-center gap-1 text-sm text-white">
                <FiCalendar /> {movie.Released}
              </span>
              <span className="flex items-center gap-1 text-sm text-white">
                <FiClock /> {movie.Runtime}
              </span>
              <span className="flex items-center gap-1 text-sm text-yellow-400">
                <FiStar /> {movie.imdbRating}
              </span>
            </div>

            <p className="mt-5 leading-relaxed text-gray-300">{movie.Plot}</p>

            <div className="mt-5 space-y-1.5 text-sm text-gray-400">
              <p>
                <span className="font-semibold text-white">Country: </span>
                {movie.Country}
              </p>
              <p>
                <span className="font-semibold text-white">Genre: </span>
                {movie.Genre}
              </p>
              <p>
                <span className="font-semibold text-white">Release Date: </span>
                {movie.Released}
              </p>
              <p>
                <span className="font-semibold text-white">Production: </span>
                {movie.Production && movie.Production !== 'N/A' ? movie.Production : movie.Director}
              </p>
              <p>
                <span className="font-semibold text-white">Cast: </span>
                {movie.Actors}
              </p>
            </div>

            {isSeries && (
              <EpisodeList imdbID={movie.imdbID} totalSeasons={movie.totalSeasons} />
            )}
          </div>
        </div>

        <CommentSection movieTitle={movie.Title} />
      </div>

      <MovieGridSection
        title="You may also like"
        query={genres[0] || movie.Title.split(' ')[0]}
        limit={8}
      />
    </div>
  )
}

export default MovieInfo