import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Plus, Minus, Tag, Calendar, MapPin, User, Lock, Sparkles } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { getSingleEvent } from '../features/event/eventSlice.js'
import { getMe } from '../features/auth/authSlice.js'
import LoadingScreen from '../components/LoadingScreen'
import { applyCoupon, bookTicket } from '../features/orders/orderSlice.js'

export default function BookTicket() {

  const { eid } = useParams()
  const { user } = useSelector(state => state.auth)
  const { event, eventLoading, eventError, eventErrorMessage } = useSelector(state => state.event)
  const { coupon, orderLoading, orderError, orderErrorMessage } = useSelector(state => state.order)
  const [ticketCount, setTicketCount] = useState(1)
  const [couponApplied, setCouponApplied] = useState(false)
  const [couponCode, setCouponCode] = useState('')
  const [agreed, setAgreed] = useState(true)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    if (eid) dispatch(getSingleEvent(eid))
    if (user && user.token) dispatch(getMe())
  }, [eid, dispatch])

  useEffect(() => {
    if (eventError && eventErrorMessage)
      toast.error(eventErrorMessage, { position: 'top-center', theme: 'dark' })
    if (orderError && orderErrorMessage)
      toast.error(orderErrorMessage, { position: 'top-center', theme: 'dark' })
  }, [eventError, eventErrorMessage, orderError, orderErrorMessage])

  if (eventLoading || orderLoading) return <LoadingScreen />
  if (!event) return <p className="text-white text-center pt-40">No event found</p>

  const seats = ticketCount
  const subtotal = (event.ticketPrice || 0) * seats
  const discountRate = couponApplied ? (coupon?.couponDiscount || 0) : 0
  const discount = Math.round((subtotal * discountRate) / 100)
  const total = subtotal - discount

  const handleApplyCoupon = async (e) => {
    e.preventDefault()
    try {
      const res = await dispatch(applyCoupon({ couponCode })).unwrap()
      setCouponApplied(true)
      toast.success(`Coupon applied! ${res.couponDiscount}% off`, { position: 'top-center', theme: 'dark' })
    } catch (err) {
      setCouponApplied(false)
      toast.error(err, { position: 'top-center', theme: 'dark' })
    }
  }

  const handleTicketBooking = async () => {
    if (!agreed) {
      toast.error('Please agree to Terms & Conditions', { position: 'top-center', theme: 'dark' })
      return
    }
    try {
      await dispatch(bookTicket({
        eventId: eid,
        numberOfSeats: ticketCount,
        couponCode: couponCode || null,
      })).unwrap()
      toast.success('Booking confirmed!', { position: 'top-center', theme: 'dark' })
      navigate(`/auth/book/${eid}`, { state: { ticketCount, coupon } })
    } catch (err) {
      toast.error(err, { position: 'top-center', theme: 'dark' })
    }
  }

  return (
    <div className="min-h-screen bg-[#030712] pb-20 relative overflow-hidden">

      {/* ── Background glow blobs (same as Home) ── */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-28">

        {/* Back button */}
        <Link to={`/events/${event._id}`}>
          <motion.button
            className="mb-8 flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-cyan-400"
            whileHover={{ x: -4 }}
          >
            <ArrowLeft className="h-4 w-4" /> Back to Event
          </motion.button>
        </Link>

        {/* Page heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-sm text-zinc-300">Secure Booking</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white md:text-5xl">
            Book Your{' '}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Ticket
            </span>
          </h1>
        </motion.div>

        <motion.div
          className="flex flex-col gap-8 lg:flex-row"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {/* ── LEFT COLUMN ── */}
          <div className="flex-1 space-y-5">

            {/* Event Mini Card */}
            <div className="flex items-center gap-4 rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-2xl">
              <img
                src={event.eventImage}
                alt={event.title}
                className="h-20 w-20 rounded-2xl object-cover ring-2 ring-violet-500/30"
                loading="lazy"
              />
              <div>
                <h3 className="font-black text-lg text-white leading-tight">{event.title}</h3>
                <p className="text-sm text-cyan-400 mt-0.5">{event.eventArtistName}</p>
                <div className="mt-2 flex items-center gap-3 text-xs text-zinc-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {event.eventDate
                      ? new Date(event.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
                      : 'N/A'}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {event.eventLocation}
                  </span>
                </div>
              </div>
            </div>

            {/* Seat Selector */}
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
              <h4 className="mb-5 font-bold text-lg text-white">Select Seats</h4>
              <div className="flex items-center gap-6">
                <motion.button
                  onClick={() => setTicketCount(prev => Math.max(1, prev - 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-all hover:border-cyan-400 hover:text-cyan-400"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Decrease seats"
                >
                  <Minus className="h-5 w-5" />
                </motion.button>

                <span className="text-5xl font-black text-white">{ticketCount}</span>

                <motion.button
                  onClick={() => setTicketCount(prev => Math.min(5, prev + 1))}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-all hover:border-cyan-400 hover:text-cyan-400"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Increase seats"
                >
                  <Plus className="h-5 w-5" />
                </motion.button>
                <span className="text-sm text-zinc-500">Max 5 seats</span>
              </div>
            </div>

            {/* Coupon */}
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
              <h4 className="mb-4 flex items-center gap-2 font-bold text-lg text-white">
                <Tag className="h-5 w-5 text-cyan-400" /> Apply Coupon
              </h4>
              <form onSubmit={handleApplyCoupon} className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter coupon code"
                  className={`flex-1 rounded-xl border px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-zinc-600 focus:border-cyan-400/60 focus:ring-1 focus:ring-cyan-400/20
                    ${couponApplied
                      ? 'border-cyan-500/40 bg-cyan-500/10'
                      : 'border-white/10 bg-black/30'
                    }`}
                  value={couponCode}
                  onChange={(e) => { setCouponCode(e.target.value); setCouponApplied(false) }}
                  disabled={couponApplied}
                />
                <motion.button
                  type="submit"
                  className="rounded-xl bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/20 disabled:opacity-50"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={couponApplied}
                >
                  Apply
                </motion.button>
              </form>
              {couponApplied && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 flex items-center justify-between text-sm"
                >
                  <span className="text-cyan-400">Discount ({coupon?.couponDiscount}%) applied 🎉</span>
                  <span className="text-cyan-400 font-semibold">-₹{discount.toLocaleString('en-IN')}</span>
                </motion.div>
              )}
            </div>

            {/* Credits */}
            {user && (
              <div className="flex items-center justify-between rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20">
                    <User className="h-4 w-4 text-violet-400" />
                  </div>
                  <span className="text-sm text-zinc-400">Your Credits</span>
                </div>
                <span className="text-2xl font-black text-white">
                  ₹{user.credits?.toLocaleString('en-IN') || 0}
                </span>
              </div>
            )}

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={agreed}
                onChange={e => setAgreed(e.target.checked)}
                className="mt-1 h-4 w-4 rounded accent-violet-500"
              />
              <span className="text-sm text-zinc-500">
                I agree to the{' '}
                <span className="text-cyan-400 cursor-pointer hover:underline">Terms & Conditions</span>{' '}
                and{' '}
                <span className="text-cyan-400 cursor-pointer hover:underline">Refund Policy</span>
              </span>
            </label>

            {/* Confirm Button */}
            <motion.button
              onClick={handleTicketBooking}
              type="button"
              className="w-full rounded-full bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 py-4 text-lg font-bold text-white shadow-2xl shadow-violet-500/25 transition-all duration-300 disabled:opacity-50"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={!agreed}
            >
              Confirm Booking
            </motion.button>
          </div>

          {/* ── RIGHT COLUMN — Order Summary ── */}
          <div className="lg:w-96">
            <motion.div
              className="sticky top-28 rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur-2xl"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              {/* Subtle inner glow */}
              <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-br from-violet-600/5 via-transparent to-cyan-500/5" />

              <h3 className="mb-6 text-xl font-black text-white relative z-10">Order Summary</h3>

              <div className="relative z-10 mb-5 space-y-2 border-b border-white/10 pb-5">
                <p className="font-bold text-white">{event.title}</p>
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <Calendar className="h-3.5 w-3.5" />
                  {event.eventDate
                    ? new Date(event.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
                    : 'N/A'}
                </div>
                <p className="text-sm text-cyan-400">{event.eventArtistName}</p>
              </div>

              <div className="relative z-10 mb-5 space-y-3 border-b border-white/10 pb-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">{seats} × ₹{(event.ticketPrice || 0).toLocaleString('en-IN')}</span>
                  <span className="text-white font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {couponApplied && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-cyan-400">Discount ({coupon?.couponDiscount}%)</span>
                    <span className="text-cyan-400 font-semibold">-₹{discount.toLocaleString('en-IN')}</span>
                  </div>
                )}
              </div>

              <div className="relative z-10 mb-6 flex items-center justify-between">
                <span className="text-lg font-bold text-white">Total</span>
                <span className="text-2xl font-black bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  ₹{total.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="relative z-10 flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-black/20 py-3 text-xs text-zinc-500">
                <Lock className="h-3.5 w-3.5" />
                <span>Secure checkout • 256-bit SSL</span>
              </div>
            </motion.div>
          </div>

        </motion.div>
      </div>
    </div>
  )
}
