import Gallery from './components/Gallery'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 tracking-tight hover:text-blue-500 transition-colors duration-300 cursor-default">
         Photo Gallery
      </h1>
      <div className="max-w-6xl mx-auto">
        <Gallery />
      </div>
    </div>
  )
}

export default App