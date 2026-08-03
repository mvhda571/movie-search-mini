import { useEffect, useState } from 'react'
import { getMoviesByIds } from '../api/omdb'

export function useMoviesByIds(ids) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    setLoading(true)

    getMoviesByIds(ids)
      .then((list) => {
        if (active) setData(list)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [ids.join(',')])

  return { data, loading }
}
