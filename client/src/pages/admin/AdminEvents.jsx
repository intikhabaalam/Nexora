import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, SlidersHorizontal, Edit3, Plus, X } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import {
  editEvent,
  getAllEvents,
  updateEventAdmin
} from '../../features/admin/adminSlice'
import { toast } from 'react-toastify'
import LoadingScreen from '../../components/LoadingScreen'
import EditEventForm from './EditEventForm'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  }
}

export default function AdminEvents() {
  const [showEditModal, setShowEditModal] = useState(false)
  const dispatch = useDispatch()

  const {
    events = [],
    adminLoading,
    adminErrorMessage,
    adminError
  } = useSelector(state => state.admin)

  useEffect(() => {
    dispatch(getAllEvents())
  }, [dispatch])

  useEffect(() => {
    if (adminError && adminErrorMessage) {
      toast.error(adminErrorMessage, {
        position: 'top-center',
        theme: 'dark'
      })
    }
  }, [adminError, adminErrorMessage])

  useEffect(() => {
    document.body.style.overflow = showEditModal ? 'hidden' : 'auto'
    return () => (document.body.style.overflow = 'auto')
  }, [showEditModal])

  const handleEditEvent = (event) => {
    dispatch(editEvent(event))
    setShowEditModal(true)
  }

  const handleToggleActive = (ev) => {
    const fd = new FormData()
    fd.append('isActive', !ev.isActive)

    dispatch(updateEventAdmin({ id: ev._id, formData: fd }))
  }

  if (adminLoading) return <LoadingScreen />

  return (
    <div
      className="min-h-screen text-white p-6"
      style={{
        background:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,211,238,0.12), transparent), #050816"
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold text-white">
              Events
            </h1>

            <Link to="/admin/events/create">
              <motion.button
                className="flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-2 text-sm font-bold text-black"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                <Plus className="h-4 w-4" />
                Create Event
              </motion.button>
            </Link>
          </div>

          {/* SEARCH */}
          <div className="flex gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-cyan-400/20 bg-[#0F172A]/80 px-4 py-2 backdrop-blur-xl">
              <Search className="h-4 w-4 text-cyan-300" />
              <input
                type="text"
                placeholder="Search events..."
                className="bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
              />
            </div>

            <button className="flex items-center gap-2 rounded-xl border border-cyan-400/20 px-4 py-2 text-sm text-cyan-300 hover:bg-cyan-400/10 transition">
              <SlidersHorizontal className="h-4 w-4" />
              Filter
            </button>
          </div>
        </div>

        {/* TABLE */}
        <motion.div
          className="rounded-3xl border border-cyan-400/20 bg-[#0F172A]/95 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(34,211,238,0.06)]"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-cyan-400/10 text-zinc-400">
                  <th className="p-4 text-left">Event</th>
                  <th>Artist</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Active</th>
                  <th>Price</th>
                  <th>Seats</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {events.map(ev => (
                  <tr
                    key={ev._id}
                    className="border-b border-cyan-400/10 hover:bg-cyan-400/5 transition"
                  >
                    {/* EVENT */}
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={ev.eventImage}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <span className="text-white font-medium">
                        {ev.title}
                      </span>
                    </td>

                    <td className="text-zinc-400">
                      {ev.eventArtistName}
                    </td>

                    <td className="text-zinc-400">
                      {new Date(ev.eventDate).toLocaleDateString('en-IN')}
                    </td>

                    <td>
                      <span className="px-3 py-1 rounded-full text-xs bg-cyan-400/10 text-cyan-300">
                        {ev.status}
                      </span>
                    </td>

                    {/* ACTIVE */}
                    <td>
                      <button
                        onClick={() => handleToggleActive(ev)}
                        className={`w-10 h-5 rounded-full transition ${
                          ev.isActive
                            ? 'bg-cyan-400'
                            : 'bg-zinc-600'
                        }`}
                      />
                    </td>

                    <td className="text-white font-semibold">
                      ₹{ev.ticketPrice?.toLocaleString('en-IN')}
                    </td>

                    <td className="text-zinc-400">
                      {ev.totalSeats}
                    </td>

                    <td>
                      <button
                        onClick={() => handleEditEvent(ev)}
                        className="text-cyan-300 hover:text-cyan-200 transition"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>

      {/* MODAL */}
      {showEditModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setShowEditModal(false)}
        >
          <div
            className="relative w-full max-w-lg"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-3 right-3 text-zinc-400 hover:text-white"
            >
              <X />
            </button>

            <EditEventForm
              onCancel={() => setShowEditModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  )
}