import { useReducer, useCallback, useMemo, useState } from 'react'
import useFetchPhotos from '../hooks/useFetchPhotos'
import favouritesReducer from '../reducers/favouritesReducer'
import PhotoCard from './PhotoCard'
import SearchBar from './SearchBar'

const getInitialFavourites = () => {
  const saved = localStorage.getItem('favourites')
  return saved ? JSON.parse(saved) : []
}

const Gallery = () => {
  const { photos, loading, error } = useFetchPhotos()
  const [favourites, dispatch] = useReducer(favouritesReducer, [], getInitialFavourites)
  const [searchQuery, setSearchQuery] = useState('')

  useMemo(() => {
    localStorage.setItem('favourites', JSON.stringify(favourites))
  }, [favourites])

  const handleToggleFavourite = useCallback((id) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', id })
  }, [])

  const filteredPhotos = useMemo(() => {
    // limit to 2 photos per author
    const authorCount = {}
    const dedupedPhotos = photos.filter(photo => {
      const count = authorCount[photo.author] || 0
      if (count < 2) {
        authorCount[photo.author] = count + 1
        return true
      }
      return false
    })

    return dedupedPhotos.filter(photo =>
      photo.author.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [photos, searchQuery])

  if (loading) return (
    <div className="flex justify-center items-center h-64">
      <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
    </div>
  )

  if (error) return (
    <div className="text-center text-red-500 mt-10">Error: {error}</div>
  )

  return (
    <div>
      <SearchBar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredPhotos.map(photo => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFavourited={favourites.includes(photo.id)}
            onToggleFavourite={handleToggleFavourite}
          />
        ))}
      </div>
    </div>
  )
}

export default Gallery
