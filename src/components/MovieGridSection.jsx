import { useMovieSearch } from '../hooks/useMovieSearch'
import SectionHeader from './SectionHeader'
import MovieCard from './MovieCard'
import Loader from './Loader'
const MovieGridSection = ({
  eyebrow,
  title,
  badge,
  query,
  type,
  limit = 4,
  columns = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
}) => {
  const { data, loading, error } = useMovieSearch(query, { type, limit })

  return (
    <section className="px-6 md:px-10 py-8">
      <SectionHeader eyebrow={eyebrow} title={title} badge={badge} />

      {loading && <Loader />}

      {!loading && error && (
        <p className="text-sm text-white/50">Ma'lumot topilmadi.</p>
      )}

      {!loading && !error && (
        <div className={`grid ${columns} gap-4 md:gap-5`}>
          {data.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </section>
  )
}

export default MovieGridSection
