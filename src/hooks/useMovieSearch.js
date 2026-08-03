import { useEffect, useState } from 'react'
import { searchMovies } from '../api/omdb'

export function useMovieSearch(query, { type, year, limit } = {}) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    searchMovies(query, { type, year })
      .then((list) => {
        if (!active) return
        setData(limit ? list.slice(0, limit) : list)
      })
      .catch((err) => {
        if (active) setError(err.message || 'Xatolik yuz berdi')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [query, type, year, limit])

  return { data, loading, error }
}
