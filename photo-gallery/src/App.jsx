import Gallery from './components/Gallery'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Photo Gallery</h1>
      <div className="max-w-6xl mx-auto">
        <Gallery />
      </div>
    </div>
  )
}

export default App
