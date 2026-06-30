import { createClient } from "@supabase/supabase-js"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

export const saveTourBooking = async (booking) => {
  if (!supabase) {
    return {
      source: "demo",
      bookingId: null,
    }
  }

  const bookingId = crypto.randomUUID()
  const { error } = await supabase
    .from("tour_bookings")
    .insert({
      id: bookingId,
      route: booking.city,
      departing_date: booking.startDate || null,
      returning_date: booking.returnDate || null,
      days: Number(booking.days) || null,
      travelers: Number(booking.travelers) || 1,
      starting_point: booking.startPoint,
      address: booking.address,
      budget: booking.budget,
      interests: booking.interests,
      status: "new",
    })

  if (error) {
    throw new Error(error.message || "Booking could not be saved.")
  }

  return {
    source: "supabase",
    bookingId,
  }
}
