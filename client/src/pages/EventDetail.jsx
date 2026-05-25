import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Clock,
  Users,
  Heart,
  Star,
  Ticket,
  LogIn,
  Sparkles,
  ShieldCheck,
  Flame,
} from 'lucide-react'

import {
  getEventComment,
  getSingleEvent,
} from '../features/event/eventSlice'

import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'

import LoadingScreen from '../components/LoadingScreen'

import { toast } from 'react-toastify'

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
}

export default function EventDetail() {
  const { eid } = useParams()

  const { user } = useSelector((state) => state.auth)

  const {
    event,
    eventComments,
    eventLoading,
    eventError,
    eventErrorMessage,
  } = useSelector((state) => state.event)

  const dispatch = useDispatch()

  const isLoggedIn = !!user

  useEffect(() => {
    dispatch(getSingleEvent(eid))
    dispatch(getEventComment(eid))
  }, [dispatch, eid])

  useEffect(() => {
    if (eventError && eventErrorMessage) {
      toast.error(eventErrorMessage, {
        position: 'top-center',
        theme: 'dark',
      })
    }
  }, [eventError, eventErrorMessage])

  if (eventLoading) {
    return <LoadingScreen />
  }

  if (!event) {
    return null
  }

  const seatsLeft = event?.availableSeats || 0

  const soldOut =
    seatsLeft <= 0 ||
    event?.status === 'cancelled'

  return (
    <div className="min-h-screen overflow-hidden bg-[#030712] text-white">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div className="absolute left-[-10%] top-[-10%] h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-3xl" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]" />

      </div>

      {/* HERO */}
      <section className="relative h-[80vh] overflow-hidden">

        <img
          src={event?.eventImage}
          alt={event?.title}
          className="h-full w-full object-cover scale-105"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#030712]" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/80 via-transparent to-transparent" />

        {/* TOP BAR */}
        <div className="absolute left-0 right-0 top-0 z-20 p-6 md:p-10">

          <Link to="/events">

            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-xl transition-all hover:border-cyan-400/40 hover:bg-white/15"
            >

              <ArrowLeft className="h-4 w-4" />

              Back to Events

            </motion.button>

          </Link>

        </div>

        {/* HERO CONTENT */}
        <div className="absolute bottom-0 left-0 right-0 z-10">

          <div className="mx-auto max-w-7xl px-6 pb-16">

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
            >

              <div className="mb-6 flex flex-wrap items-center gap-3">

                <div className="flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 backdrop-blur-xl">

                  <Sparkles className="h-4 w-4 text-cyan-400" />

                  <span className="text-xs font-semibold uppercase tracking-wide text-cyan-300">
                    {event?.status}
                  </span>

                </div>

                <div className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-medium text-zinc-300 backdrop-blur-xl">
                  {event?.duration}
                </div>

              </div>

              <h1 className="max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">
                {event?.title}
              </h1>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-zinc-300">

                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-cyan-400" />

                  <span className="text-sm md:text-base">
                    {new Date(
                      event?.eventDate
                    ).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-cyan-400" />

                  <span className="text-sm md:text-base">
                    {event?.eventLocation}
                  </span>
                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* MAIN */}
      <section className="relative z-20 -mt-24 pb-24">

        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_420px]">

          {/* LEFT SIDE */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl md:p-10"
          >

            {/* ARTIST */}
            <div className="mb-8 flex items-center gap-3">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg shadow-cyan-500/20">

                <Ticket className="h-6 w-6" />

              </div>

              <div>
                <p className="text-sm text-zinc-500">
                  Hosted By
                </p>

                <h3 className="text-xl font-bold text-white">
                  {event?.eventArtistName}
                </h3>
              </div>

            </div>

            {/* DESCRIPTION */}
            <div className="mb-12">

              <h2 className="mb-5 text-3xl font-black">
                About Event
              </h2>

              <p className="text-lg leading-relaxed text-zinc-400">
                {event?.description}
              </p>

            </div>

            {/* INFO GRID */}
            <div className="mb-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

              {[
                {
                  icon: Calendar,
                  label: 'Date',
                  value: new Date(
                    event?.eventDate
                  ).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }),
                },
                {
                  icon: MapPin,
                  label: 'Location',
                  value: event?.eventLocation,
                },
                {
                  icon: Clock,
                  label: 'Duration',
                  value: event?.duration,
                },
                {
                  icon: Users,
                  label: 'Seats',
                  value: `${event?.totalSeats} Capacity`,
                },
              ].map((item) => (
                <motion.div
                  whileHover={{
                    y: -5,
                  }}
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl"
                >

                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600/20 to-cyan-500/20">

                    <item.icon className="h-5 w-5 text-cyan-400" />

                  </div>

                  <p className="text-sm text-zinc-500">
                    {item.label}
                  </p>

                  <h4 className="mt-2 font-bold text-white">
                    {item.value}
                  </h4>

                </motion.div>
              ))}

            </div>

            {/* REVIEWS */}
            <div>

              <div className="mb-8 flex items-center justify-between">

                <h2 className="text-3xl font-black">
                  Reviews
                </h2>

                <div className="flex items-center gap-2 rounded-full border border-yellow-400/20 bg-yellow-400/10 px-4 py-2">

                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />

                  <span className="text-sm font-semibold text-yellow-300">
                    {eventComments?.length || 0} Reviews
                  </span>

                </div>

              </div>

              {eventComments?.length > 0 ? (

                <div className="space-y-5">

                  {eventComments.map((c) => {
                    const initials =
                      c?.user?.name
                        ?.split(' ')
                        ?.map((n) => n[0])
                        ?.join('') || '?'

                    return (
                      <motion.div
                        key={c._id}
                        initial={{
                          opacity: 0,
                          y: 20,
                        }}
                        whileInView={{
                          opacity: 1,
                          y: 0,
                        }}
                        viewport={{
                          once: true,
                        }}
                        className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                      >

                        <div className="mb-4 flex items-start justify-between">

                          <div className="flex items-center gap-4">

                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-sm font-black text-white">
                              {initials}
                            </div>

                            <div>

                              <h4 className="font-semibold text-white">
                                {c?.user?.name}
                              </h4>

                              <p className="text-xs text-zinc-500">
                                {new Date(
                                  c?.createdAt
                                ).toLocaleDateString(
                                  'en-IN'
                                )}
                              </p>

                            </div>

                          </div>

                          <div className="flex gap-1">

                            {Array.from({
                              length: 5,
                            }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < c?.rating
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-zinc-700'
                                }`}
                              />
                            ))}

                          </div>

                        </div>

                        <p className="leading-relaxed text-zinc-400">
                          {c?.text}
                        </p>

                      </motion.div>
                    )
                  })}

                </div>

              ) : (

                <div className="rounded-3xl border border-dashed border-white/10 bg-white/5 p-12 text-center">

                  <Star className="mx-auto mb-4 h-12 w-12 text-zinc-600" />

                  <h3 className="text-2xl font-bold text-white">
                    No Reviews Yet
                  </h3>

                  <p className="mt-3 text-zinc-500">
                    Be the first one to review this
                    event.
                  </p>

                </div>

              )}

            </div>

          </motion.div>

          {/* RIGHT BOOKING CARD */}
          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="h-fit lg:sticky lg:top-28"
          >

            <div className="overflow-hidden rounded-[40px] border border-white/10 bg-white/5 backdrop-blur-2xl">

              {/* TOP */}
              <div className="border-b border-white/10 p-8">

                <div className="mb-4 flex items-center justify-between">

                  <div>

                    <p className="text-sm text-zinc-500">
                      Ticket Price
                    </p>

                    <h2 className="mt-2 text-5xl font-black">
                      ₹
                      {event?.ticketPrice?.toLocaleString(
                        'en-IN'
                      )}
                    </h2>

                  </div>

                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-r from-violet-600 to-cyan-500 shadow-lg shadow-cyan-500/20">

                    <Ticket className="h-7 w-7 text-white" />

                  </div>

                </div>

                {/* SEATS */}
                <div className="mt-6">

                  <div className="mb-2 flex items-center justify-between text-sm">

                    <span className="text-zinc-500">
                      Seats Left
                    </span>

                    <span
                      className={`font-semibold ${
                        seatsLeft < 10
                          ? 'text-red-400'
                          : 'text-cyan-400'
                      }`}
                    >
                      {seatsLeft} remaining
                    </span>

                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-white/10">

                    <div
                      className={`h-full rounded-full ${
                        seatsLeft < 10
                          ? 'bg-red-500'
                          : 'bg-gradient-to-r from-violet-500 to-cyan-400'
                      }`}
                      style={{
                        width: `${
                          (seatsLeft /
                            event?.totalSeats) *
                          100
                        }%`,
                      }}
                    />

                  </div>

                </div>

              </div>

              {/* FEATURES */}
              <div className="space-y-4 border-b border-white/10 p-8">

                {[
                  'Instant booking confirmation',
                  'Digital event ticket',
                  'Secure payment process',
                  'Priority support',
                ].map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10">

                      <ShieldCheck className="h-4 w-4 text-cyan-400" />

                    </div>

                    <span className="text-sm text-zinc-300">
                      {feature}
                    </span>

                  </div>
                ))}

              </div>

              {/* BUTTONS */}
              <div className="p-8">

                {isLoggedIn ? (

                  <div className="space-y-4">

                    <Link
                      to={`/events/${event?._id}/book`}
                    >

                      <motion.button
                        whileHover={{
                          scale: 1.02,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        disabled={soldOut}
                        className={`w-full rounded-2xl py-4 text-sm font-bold transition-all duration-300 ${
                          soldOut
                            ? 'cursor-not-allowed bg-zinc-700 text-zinc-400'
                            : 'bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 text-white shadow-xl shadow-cyan-500/20'
                        }`}
                      >
                        {soldOut
                          ? 'Sold Out'
                          : 'Book Tickets'}
                      </motion.button>

                    </Link>

                    <motion.button
                      whileHover={{
                        scale: 1.02,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-4 text-sm font-semibold text-white transition-all hover:border-pink-400/40 hover:text-pink-300"
                    >

                      <Heart className="h-4 w-4" />

                      Add to Wishlist

                    </motion.button>

                  </div>

                ) : (

                  <div className="rounded-3xl border border-yellow-400/20 bg-yellow-400/5 p-6 text-center">

                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400/10">

                      <LogIn className="h-7 w-7 text-yellow-300" />

                    </div>

                    <h3 className="text-xl font-bold text-white">
                      Login Required
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      Login to book tickets and save
                      this event to your wishlist.
                    </p>

                    <div className="mt-6 flex gap-3">

                      <Link
                        to="/login"
                        className="flex-1"
                      >

                        <motion.button
                          whileHover={{
                            scale: 1.03,
                          }}
                          whileTap={{
                            scale: 0.97,
                          }}
                          className="w-full rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 py-3 text-sm font-bold text-white"
                        >
                          Login
                        </motion.button>

                      </Link>

                      <Link
                        to="/register"
                        className="flex-1"
                      >

                        <motion.button
                          whileHover={{
                            scale: 1.03,
                          }}
                          whileTap={{
                            scale: 0.97,
                          }}
                          className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 text-sm font-semibold text-white transition-all hover:border-cyan-400/40"
                        >
                          Register
                        </motion.button>

                      </Link>

                    </div>

                  </div>

                )}

              </div>

            </div>

            {/* EXTRA CARD */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
              }}
              className="mt-6 rounded-[32px] border border-white/10 bg-gradient-to-r from-violet-600/10 to-cyan-500/10 p-6 backdrop-blur-2xl"
            >

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500">

                  <Flame className="h-6 w-6 text-white" />

                </div>

                <div>

                  <h4 className="text-lg font-bold text-white">
                    Trending Event
                  </h4>

                  <p className="text-sm text-zinc-400">
                    High demand event with fast
                    booking activity.
                  </p>

                </div>

              </div>

            </motion.div>

          </motion.div>

        </div>

      </section>

    </div>
  )
}