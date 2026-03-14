const PhotoCard = ({ photo, isFavourited, onToggleFavourite }) => {
  return (
    <div className="rounded-xl overflow-hidden shadow-md bg-white transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
      <img
        src={`https://picsum.photos/id/${photo.id}/400/300`}
        alt={photo.author}
        className="w-full h-48 object-cover"
      />
      <div className="p-3 flex justify-between items-center">
        <p className="text-sm font-medium text-gray-700">{photo.author}</p>
        <button onClick={() => onToggleFavourite(photo.id)}>
          <span className={`text-2xl ${isFavourited ? 'text-red-500' : 'text-gray-300'}`}>
            ♥
          </span>
        </button>
      </div>
    </div>
  )
}

export default PhotoCard