import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import RecentlyUpdated from './components/RecentlyUpdated'
import Trending from './components/Trending'
import MovieGridSection from './components/MovieGridSection'
import MovieInfo from './components/MovieInfo'
import Footer from './components/Footer'

function Home() {
  return (
    <>
      <Hero />
      <RecentlyUpdated />
      <Trending />
      <MovieGridSection
        eyebrow="Fresh Picks"
        title="New Releases - Movies"
        query="guardians"
        type="movie"
        limit={4}
      />
      <MovieGridSection
        eyebrow="Fresh Picks"
        title="New Releases - Series"
        query="black"
        type="series"
        limit={4}
      />
      <MovieGridSection
        title="Recommended"
        badge={8}
        query="man"
        limit={8}
        columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
      />
    </>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieInfo />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
