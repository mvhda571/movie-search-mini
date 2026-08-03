import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiBell, FiMenu, FiX } from 'react-icons/fi'
import SearchBar from './SearchBar'

const leftLinks = [
  { label: 'Home', to: '/' },
  { label: 'Genre', to: '/' },
  { label: 'Country', to: '/' },
]

const rightLinks = [
  { label: 'Movies', to: '/' },
  { label: 'Series', to: '/' },
  { label: 'Animation', to: '/' },
]

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur border-b border-white/10 px-4 md:px-6 py-3">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4">
        <div className="hidden md:flex items-center gap-6 shrink-0 whitespace-nowrap text-sm text-white">
          {leftLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className={`relative transition ${
                label === 'Home' ? 'font-semibold' : 'font-normal text-white/80 hover:text-white'
              }`}
            >
              {label}
              {label === 'Home' && (
                <span className="absolute left-1/2 -bottom-1.5 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-error" />
              )}
            </Link>
          ))}
        </div>

        <button
          className="md:hidden btn btn-ghost btn-sm text-white"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>

        <div className="flex-1 flex justify-center px-2 min-w-0">
          <div className="w-full max-w-md min-w-0">
            <SearchBar />
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-6 shrink-0 whitespace-nowrap text-sm text-white">
          {rightLinks.map(({ label, to }) => (
            <Link key={label} to={to} className="font-normal text-white/80 hover:text-white transition">
              {label}
            </Link>
          ))}
          <span
            onClick={() => console.log('[Navbar] Login/Signup bosildi')}
            className="text-white/80 cursor-pointer hover:text-white"
          >
            Login/Signup
          </span>
          <button
            onClick={() => console.log('[Navbar] Bildirishnomalar bosildi')}
            className="btn btn-circle btn-ghost btn-sm text-white"
          >
            <FiBell />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-3 flex flex-col gap-3 text-sm text-white px-2">
          {[...leftLinks, ...rightLinks].map(({ label, to }) => (
            <Link key={label} to={to} onClick={() => setMobileOpen(false)} className="text-white/80 hover:text-white">
              {label}
            </Link>
          ))}
          <span className="text-white/80">Login/Signup</span>
        </div>
      )}
    </nav>
  )
}

export default Navbar
