import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  SlidersHorizontal,
  Sparkles,
  Calendar,
  Flame,
  Grid3X3,
} from 'lucide-react'

import EventCard from '../components/EventCard'
import LoadingScreen from '../components/LoadingScreen'

import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useMemo, useState } from 'react'

import { getEvents } from '../features/event/eventSlice'

const categories = [
  'All',
  'Music',
  'Art',
  'Tech',
  'Comedy',
  'Film',
  'Sports',
  'Food',
]

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

export default function Events() {
  const { events = [], eventLoading } = useSelector(
    (state) => state.event
  )

  const dispatch = useDispatch()

  const [activeCategory, setActiveCategory] =
    useState('All')

  const [search, setSearch] = useState('')

  useEffect(() => {
    dispatch(getEvents())
  }, [dispatch])

  const filteredEvents = useMemo(() => {
    let filtered = [...events]

    if (activeCategory !== 'All') {
      filtered = filtered.filter(
        (event) =>
          event.category?.toLowerCase() ===
          activeCategory.toLowerCase()
      )
    }

    if (search.trim()) {
      filtered = filtered.filter(
        (event) =>
          event.title
            ?.toLowerCase()
            .includes(search.toLowerCase()) ||
          event.eventLocation
            ?.toLowerCase()
            .includes(search.toLowerCase()) ||
          event.eventArtistName
            ?.toLowerCase()
            .includes(search.toLowerCase())
      )
    }

    return filtered
  }, [events, activeCategory, search])

  if (eventLoading) {
    return <LoadingScreen />
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] pb-20 pt-32 text-white">

      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-3xl" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]" />

      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">

        {/* HERO */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >

          {/* LEFT */}
          <div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-cyan-400" />

              <span className="text-sm text-zinc-300">
                Discover Amazing Experiences
              </span>
            </div>

            <h1 className="text-5xl font-black tracking-tight md:text-7xl">
              Explore{' '}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Events
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">
              Find concerts, tournaments, workshops,
              stand-up comedy, tech meetups, and
              unforgettable experiences near you.
            </p>

          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">

              <div className="flex items-center gap-2 text-zinc-400">
                <Calendar className="h-4 w-4" />

                <span className="text-sm">
                  Total Events
                </span>
              </div>

              <h3 className="mt-3 text-3xl font-black">
                {events.length}
              </h3>

            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">

              <div className="flex items-center gap-2 text-zinc-400">
                <Flame className="h-4 w-4" />

                <span className="text-sm">
                  Trending
                </span>
              </div>

              <h3 className="mt-3 text-3xl font-black text-cyan-400">
                12+
              </h3>

            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">

              <div className="flex items-center gap-2 text-zinc-400">
                <Grid3X3 className="h-4 w-4" />

                <span className="text-sm">
                  Categories
                </span>
              </div>

              <h3 className="mt-3 text-3xl font-black text-violet-400">
                {categories.length}
              </h3>

            </div>

          </div>

        </motion.div>

        {/* FILTER BAR */}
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
            delay: 0.1,
          }}
          className="mb-10 rounded-[32px] border border-white/10 bg-white/5 p-5 backdrop-blur-2xl"
        >

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            {/* CATEGORIES */}
            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">

              {categories.map((cat) => (

                <motion.button
                  key={cat}
                  onClick={() =>
                    setActiveCategory(cat)
                  }
                  whileHover={{
                    y: -2,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  className={`whitespace-nowrap rounded-2xl px-5 py-3 text-sm font-semibold transition-all duration-300 ${
                    activeCategory === cat
                      ? 'bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                      : 'border border-white/10 bg-white/5 text-zinc-400 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  {cat}
                </motion.button>

              ))}

            </div>

            {/* SEARCH + SORT */}
            <div className="flex flex-col gap-3 sm:flex-row">

              {/* SEARCH */}
              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-xl transition-all duration-300 focus-within:border-cyan-400/40">

                <Search className="h-4 w-4 text-zinc-500" />

                <input
                  type="text"
                  placeholder="Search events..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500 sm:w-64"
                />

              </div>

              {/* SORT */}
              <motion.button
                whileHover={{
                  y: -2,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-zinc-300 backdrop-blur-xl transition-all hover:border-cyan-400/40 hover:text-white"
              >

                <SlidersHorizontal className="h-4 w-4" />

                Sort

              </motion.button>

            </div>

          </div>

        </motion.div>

        {/* RESULTS */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          className="mb-8 flex items-center justify-between"
        >

          <div>

            <h2 className="text-2xl font-black text-white">
              {activeCategory} Events
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Showing {filteredEvents.length} events
            </p>

          </div>

        </motion.div>

        {/* GRID */}
        {filteredEvents.length > 0 ? (

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3"
          >

            <AnimatePresence>

              {filteredEvents.map((event, i) => (

                <motion.div
                  key={event?._id || i}
                  variants={fadeUp}
                  layout
                >

                  <EventCard
                    event={event}
                    index={i}
                  />

                </motion.div>

              ))}

            </AnimatePresence>

          </motion.div>

        ) : (

          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="flex flex-col items-center justify-center rounded-[36px] border border-white/10 bg-white/5 px-6 py-24 text-center backdrop-blur-2xl"
          >

            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-violet-600/20 to-cyan-500/20">

              <Search className="h-10 w-10 text-cyan-400" />

            </div>

            <h2 className="text-3xl font-black text-white">
              No Events Found
            </h2>

            <p className="mt-4 max-w-md text-zinc-400">
              Try searching with different keywords or
              switch categories to explore more events.
            </p>

          </motion.div>

        )}

      </div>
    </div>
  )
}