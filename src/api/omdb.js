import axios from 'axios'

export const API_KEY = '876bc027'

export const omdb = axios.create({
  baseURL: 'https://www.omdbapi.com/',
  params: { apikey: API_KEY },
})

export const FALLBACK_POSTER = 'https://placehold.co/400x600/141414/ffffff?text=No+Image'

export const posterSrc = (poster) => (poster && poster !== 'N/A' ? poster : FALLBACK_POSTER)

export async function searchMovies(query, { type, year, page = 1 } = {}) {
  const res = await omdb.get('', {
    params: { s: query, type, y: year, page },
  })
  if (res.data.Response === 'True') return res.data.Search
  return []
}

export async function getMovieById(id) {
  const res = await omdb.get('', { params: { i: id, plot: 'full' } })
  if (res.data.Response === 'False') throw new Error(res.data.Error || 'Topilmadi')
  return res.data
}

export async function getMoviesByIds(ids) {
  const results = await Promise.allSettled(ids.map((id) => getMovieById(id)))
  return results.filter((r) => r.status === 'fulfilled').map((r) => r.value)
}

export async function getSeasonEpisodes(id, season) {
  const res = await omdb.get('', { params: { i: id, Season: season } })
  if (res.data.Response === 'False') return null
  return res.data
}
