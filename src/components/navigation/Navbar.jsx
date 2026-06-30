import { Link } from 'react-router-dom'
import HachiLogo from './HachiLogo'

// eslint-disable-next-line react/prop-types
const Navbar = ({ onMenuClick }) => {
  return (
    <nav className="pointer-events-none fixed left-0 right-0 top-0 z-50 flex items-start justify-between px-3 py-3 sm:px-4 sm:py-4">
      <Link
        to="/"
        className="pointer-events-auto block text-white"
        aria-label="HACHI home"
      >
        <HachiLogo className="h-14 w-14 sm:h-20 sm:w-20" />
      </Link>

      <div className="group pointer-events-auto relative flex h-11 w-24 items-center justify-end overflow-hidden rounded-full border border-white/12 bg-black/80 pr-4 shadow-[0_18px_55px_rgba(0,0,0,0.28)] backdrop-blur-md sm:h-12 sm:w-32 sm:pr-5">
        <span className="absolute inset-0 -translate-y-full bg-[#D3FD50] transition-transform duration-300 ease-out group-hover:translate-y-0" />
        <button
          onClick={onMenuClick}
          className="relative z-10 flex h-11 w-full items-center justify-end gap-3 font-[font2] text-xs uppercase tracking-[0.18em] text-white transition-colors group-hover:text-black sm:h-12"
          aria-label="Open menu"
        >
          <span className="hidden sm:block">Menu</span>
          <span className="relative block h-3 w-9">
            <span className="absolute right-0 top-0 h-px w-9 bg-white transition-all duration-300 ease-out group-hover:w-7 group-hover:bg-black" />
            <span className="absolute right-0 bottom-0 h-px w-7 bg-white transition-all duration-300 ease-out group-hover:w-9 group-hover:bg-black" />
          </span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
