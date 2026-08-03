import { useEffect, useState } from 'react'
import { getSeasonEpisodes } from '../api/omdb'
import Loader from './Loader'

const EpisodeList = ({ imdbID, totalSeasons }) => {
  const seasonCount = Number(totalSeasons) || 1
  const [season, setSeason] = useState(1)
  const [episodes, setEpisodes] = useState([])
  const [activeEpisode, setActiveEpisode] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)
    getSeasonEpisodes(imdbID, season)
      .then((data) => {
        if (!active) return
        setEpisodes(data?.Episodes ?? [])
        setActiveEpisode(0)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [imdbID, season])

  return (
    <section className="mt-10">
      <div className="dropdown mb-5">
        <div tabIndex={0} role="button" className="btn btn-sm bg-neutral-800 text-white border-none gap-2">
          Season {season} ▾
        </div>
        <ul
          tabIndex={0}
          className="dropdown-content menu z-20 mt-2 w-40 rounded-box bg-neutral-800 p-2 shadow-xl"
        >
          {Array.from({ length: seasonCount }, (_, i) => i + 1).map((s) => (
            <li key={s}>
              <button
                onClick={() => {
                  console.log('[EpisodeList] Mavsum tanlandi:', s)
                  setSeason(s)
                }}
                className={s === season ? 'active text-error' : 'text-white'}
              >
                Season {s}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {loading && <Loader label="Epizodlar yuklanmoqda..." />}

      {!loading && episodes.length === 0 && (
        <p className="text-sm text-white/50">Bu mavsum uchun epizod topilmadi.</p>
      )}

      {!loading && episodes.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {episodes.map((ep, idx) => (
            <button
              key={ep.imdbID || idx}
              onClick={() => {
                console.log('[EpisodeList] Epizod tanlandi:', `S${season}E${ep.Episode}`, ep.Title)
                setActiveEpisode(idx)
              }}
              className={`flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition ${
                idx === activeEpisode
                  ? 'bg-error text-white font-semibold'
                  : 'bg-gray-200 text-neutral-800 hover:bg-gray-300'
              }`}
            >
              <span className="truncate">
                Episode {ep.Episode}: {ep.Title}
              </span>
              {ep.imdbRating && ep.imdbRating !== 'N/A' && (
                <span className="ml-3 flex-shrink-0 text-xs opacity-80">★ {ep.imdbRating}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </section>
  )
}

export default EpisodeList
