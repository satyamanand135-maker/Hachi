import { useState } from "react"
import { saveTourBooking } from "../services/bookings"
import { planTrip } from "../services/trips"

const japanHero =
  "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=2200&q=88"

const Planning = () => {
  const [tripForm, setTripForm] = useState({
    city: "Tokyo, Mount Fuji, Kyoto",
    startDate: "",
    returnDate: "",
    days: "7",
    travelers: "2",
    startPoint: "",
    address: "",
    budget: "mid-range",
    interests: "Mount Fuji views, temples, food streets and bullet trains",
  })
  const [tripPlan, setTripPlan] = useState(null)
  const [tripStatus, setTripStatus] = useState("Choose your tour details and we will prepare the journey.")
  const [isPlanning, setIsPlanning] = useState(false)

  const updateTripForm = (field, value) => {
    setTripForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleTripSubmit = async (event) => {
    event.preventDefault()
    setIsPlanning(true)
    setTripStatus("Building your Japan tour...")

    try {
      const booking = await saveTourBooking(tripForm)
      const plan = await planTrip({
        ...tripForm,
        city: `${tripForm.city} from ${tripForm.startPoint || "your starting point"}`,
        interests: `${tripForm.interests}. Pickup/address: ${tripForm.address || "not provided"}. Return date: ${tripForm.returnDate || "flexible"}.`,
      })

      setTripPlan(plan)
      const bookingMessage =
        booking.source === "supabase"
          ? `Booking saved. Reference: ${booking.bookingId}.`
          : "Demo booking ready. Add Supabase env values to save requests."
      const planMessage =
        plan.warning ||
        (plan.source === "live"
          ? "Your tour is ready."
          : "Demo tour ready. Add VITE_GEMINI_API_KEY for live planning.")

      setTripStatus(`${bookingMessage} ${planMessage}`)
    } catch (error) {
      setTripStatus(error.message || "Tour planning failed. Try again in a moment.")
    } finally {
      setIsPlanning(false)
    }
  }

  return (
    <main className="relative h-screen h-dvh overflow-hidden bg-[#0e1624] px-4 pb-4 pt-20 text-white sm:px-6 lg:px-16">
      <img
        className="absolute inset-0 h-full w-full object-cover opacity-35"
        src={japanHero}
        alt="Tokyo Shibuya crossing at night"
      />
      <div className="absolute inset-0 bg-[#07101f]/82" />
      <div className="japan-hero-light absolute inset-0" />

      <div className="relative z-10 mx-auto grid h-full max-w-7xl min-h-0 gap-4 lg:grid-cols-[0.92fr_1.08fr]">
        <form
          onSubmit={handleTripSubmit}
          className="min-h-0 overflow-hidden rounded-[2rem] border border-white/18 bg-white/12 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:p-5"
        >
          <p className="text-[0.65rem] uppercase tracking-[0.28em] text-[#ffcad4]">Japan booking</p>
          <h1 className="mt-0.35 text-[clamp(0.5rem,3.6vw,2.6rem)] uppercase leading-[0.82]">
            Choose your tour
          </h1>

          <div className="mt-4 grid gap-2.5">
            <label className="rounded-3xl border border-white/18 bg-black/22 px-4 py-2.5 focus-within:border-[#ffcad4]">
              <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/58">Japan route</span>
              <input
                value={tripForm.city}
                onChange={(event) => updateTripForm("city", event.target.value)}
                className="mt-1 w-full bg-transparent text-base text-white outline-none placeholder:text-white/35"
                placeholder="Tokyo, Mount Fuji, Kyoto"
              />
            </label>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="rounded-3xl border border-white/18 bg-black/22 px-4 py-2.5 focus-within:border-[#ffcad4]">
                <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/58">No. of people</span>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={tripForm.travelers}
                  onChange={(event) => updateTripForm("travelers", event.target.value)}
                  className="mt-1 w-full bg-transparent text-base text-white outline-none"
                />
              </label>
              <label className="rounded-3xl border border-white/18 bg-black/22 px-4 py-2.5 focus-within:border-[#ffcad4]">
                <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/58">Budget</span>
                <select
                  value={tripForm.budget}
                  onChange={(event) => updateTripForm("budget", event.target.value)}
                  className="mt-1 w-full bg-[#111827] text-base text-white outline-none"
                >
                  <option value="budget">Budget</option>
                  <option value="mid-range">Mid-range</option>
                  <option value="premium">Premium</option>
                </select>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="rounded-3xl border border-white/18 bg-black/22 px-4 py-2.5 focus-within:border-[#ffcad4]">
                <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/58">Departing date</span>
                <input
                  type="date"
                  value={tripForm.startDate}
                  onChange={(event) => updateTripForm("startDate", event.target.value)}
                  className="mt-1 w-full bg-transparent text-base text-white outline-none [color-scheme:dark]"
                />
              </label>
              <label className="rounded-3xl border border-white/18 bg-black/22 px-4 py-2.5 focus-within:border-[#ffcad4]">
                <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/58">Coming back</span>
                <input
                  type="date"
                  value={tripForm.returnDate}
                  onChange={(event) => updateTripForm("returnDate", event.target.value)}
                  className="mt-1 w-full bg-transparent text-base text-white outline-none [color-scheme:dark]"
                />
              </label>
            </div>

            <label className="rounded-3xl border border-white/18 bg-black/22 px-4 py-2.5 focus-within:border-[#ffcad4]">
              <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/58">Starting point of journey</span>
              <input
                value={tripForm.startPoint}
                onChange={(event) => updateTripForm("startPoint", event.target.value)}
                className="mt-1 w-full bg-transparent text-base text-white outline-none placeholder:text-white/35"
                placeholder="Delhi airport, Mumbai, your city..."
              />
            </label>

            <label className="rounded-3xl border border-white/18 bg-black/22 px-4 py-2.5 focus-within:border-[#ffcad4]">
              <span className="block text-[0.65rem] uppercase tracking-[0.2em] text-white/58">Your address</span>
              <textarea
                value={tripForm.address}
                onChange={(event) => updateTripForm("address", event.target.value)}
                className="mt-1 min-h-14 w-full resize-none bg-transparent text-base text-white outline-none placeholder:text-white/35"
                placeholder="House number, street, city, state"
              />
            </label>

            <button
              type="submit"
              disabled={isPlanning}
              className="rounded-full bg-[#ffcad4] px-7 py-3 text-left text-xs uppercase tracking-[0.24em] text-[#172033] transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70"
            >
              {isPlanning ? "Planning..." : "Plan my Japan tour"}
            </button>
            <p className="font-[font1] text-xs leading-relaxed text-white/68">{tripStatus}</p>
          </div>
        </form>

        <aside className="min-h-0 overflow-hidden rounded-[2rem] border border-white/18 bg-black/28 p-4 shadow-[0_30px_90px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:p-5">
          {tripPlan ? (
            <div className="flex h-full min-h-0 flex-col">
              <p className="text-[0.65rem] uppercase tracking-[0.28em] text-[#ffcad4]">
                {tripPlan.source === "live" ? "Live itinerary" : "Starter itinerary"}
              </p>
              <h2 className="mt-2 text-[clamp(1.8rem,5vw,4.2rem)] uppercase leading-[0.86]">{tripPlan.title}</h2>
              <p className="mt-3 font-[font1] text-sm leading-relaxed text-white/76">{tripPlan.overview}</p>

              <div className="mt-4 grid min-h-0 flex-1 gap-3 overflow-hidden pr-1">
                {tripPlan.days?.slice(0, 3).map((day, index) => (
                  <article key={day.day} className="rounded-3xl bg-white/10 p-4">
                    <p className="text-[0.65rem] uppercase tracking-[0.22em] text-[#ffcad4]">
                      Day {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-2 text-xl uppercase leading-none">{day.title}</h3>
                    <p className="mt-2 line-clamp-3 font-[font1] text-sm leading-relaxed text-white/70">{day.plan}</p>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex h-full flex-col justify-between">
              <div>
                <p className="text-[0.65rem] uppercase tracking-[0.28em] text-[#ffcad4]">Tour preview</p>
                <h2 className="mt-3 text-[clamp(2.1rem,3.6vw,2.6rem)] uppercase leading-[0.84]">
                  Fuji mornings, city nights, easy returns.
                </h2>
              </div>
              <div className="grid gap-3 font-[font1] text-sm text-white/72 sm:grid-cols-3">
                <span className="rounded-3xl bg-white/10 p-4">Pickup and address saved with the request.</span>
                <span className="rounded-3xl bg-white/10 p-4">Departing and return dates shape the plan.</span>
                <span className="rounded-3xl bg-white/10 p-4">People count keeps transport realistic.</span>
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  )
}

export default Planning
