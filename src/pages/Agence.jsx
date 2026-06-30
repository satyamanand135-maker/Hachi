import { Link } from "react-router-dom"

const japanHero =
  "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=2200&q=88"

const japanTextOverlay =
  "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=1800&q=92"

const Agence = () => {
  return (
    <main className="h-screen h-dvh overflow-hidden bg-[#0e1624] text-white">
      <section className="relative h-screen h-dvh overflow-hidden">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src={japanHero}
          alt="Tokyo Shibuya crossing at night"
        />
        <div className="absolute inset-0 bg-[#10213f]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_0%,rgba(3,8,19,0.25)_34%,rgba(3,8,19,0.82)_100%)]" />
        <div className="japan-hero-mist absolute inset-0" />
        <div className="japan-hero-light absolute inset-0" />
        <div className="japan-petals absolute inset-0" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="relative z-10 flex min-h-screen flex-col px-5 pb-8 pt-24 font-[font2] sm:px-8 lg:px-16">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-white/80">
            <p>Travel Japan</p>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <h1
              className="japan-text-overlay pointer-events-none select-none text-[clamp(5.5rem,24vw,20rem)] font-black uppercase leading-[0.72] tracking-normal text-transparent"
              style={{
                backgroundImage: `url(${japanTextOverlay}), linear-gradient(90deg, #050506 0%, #0a0709 44%, #040405 100%)`,
              }}
            >
              Japan
            </h1>
            <p className="mt-5 max-w-2xl font-[font1] text-base leading-relaxed text-white/82 sm:text-lg">
              Plan a smooth Japan journey with people count, travel dates, pickup point and address ready before the first ticket is booked.
            </p>
            <Link
              to="/planning"
              className="mt-9 rounded-full border border-white/75 bg-white/10 px-8 py-4 text-sm uppercase tracking-[0.22em] text-white shadow-[0_18px_70px_rgba(0,0,0,0.35)] backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-[#10213f]"
            >
              Watch Tour
            </Link>
          </div>

          <div className="grid gap-4 text-xs uppercase tracking-[0.2em] text-white/72 sm:grid-cols-3">
            <span className="rounded-full bg-white/10 px-4 py-3 backdrop-blur-md">Tokyo city lights</span>
            <span className="rounded-full bg-white/10 px-4 py-3 backdrop-blur-md">Mount Fuji views</span>
            <span className="rounded-full bg-white/10 px-4 py-3 backdrop-blur-md">Kyoto temple walks</span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Agence
