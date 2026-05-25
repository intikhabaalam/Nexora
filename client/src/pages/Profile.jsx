// Profile.jsx

import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Edit3,
  CreditCard,
  Calendar,
  Ticket,
  Mail,
  Phone,
  Plus,
  LayoutDashboard,
  ShieldCheck,
} from 'lucide-react'

import { TrashIcon } from "@heroicons/react/24/solid"
import { Button } from "@material-tailwind/react"
import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { toast } from "react-toastify"

import { getTickets, ticketCancel } from '../features/orders/orderSlice'
import { getMe } from '../features/auth/authSlice'
import LoadingScreen from '../components/LoadingScreen'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function Profile() {
  const { orders, orderLoading, orderError } = useSelector(
    (state) => state.order
  )

  const { user } = useSelector((state) => state.auth)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [open, setOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)

  useEffect(() => {
    if (!user) {
      navigate('/login')
      return
    }

    dispatch(getTickets())

    if (user?.token) {
      dispatch(getMe())
    }
  }, [dispatch])

  const confirmCancel = async () => {
    try {
      dispatch(ticketCancel(selectedOrder))

      toast.success('Ticket Cancelled Successfully 🎉')

      setOpen(false)
    } catch (error) {
      toast.error('Something went wrong ❌')
    }
  }

  if (!user) return null

  const initials =
    user.name?.split(' ').map((n) => n[0]).join('') || '?'

  const confirmedTickets = (orders || []).filter(
    (t) => t && t.status === 'confirm'
  )

  return (
    <motion.div
      className="min-h-screen bg-[#050816] pb-20 text-white"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Banner */}
      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/10 to-[#050816]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(6,182,212,0.18),transparent_60%)]" />
      </div>

      <div className="mx-auto max-w-5xl px-5">
        {/* Profile Header */}
        <div className="-mt-16 mb-10 flex flex-col items-center gap-5 md:flex-row md:items-end">
          <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-[#050816] bg-gradient-to-br from-cyan-400/30 to-fuchsia-500/20 text-4xl font-bold text-cyan-300 shadow-[0_0_40px_rgba(34,211,238,0.2)]">
            {initials}
          </div>

          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold text-white">
              {user.name}
            </h1>

            <p className="mt-1 text-sm text-zinc-400">
              {user.email}
            </p>

            <p className="text-sm text-zinc-500">
              {user.phone || 'No phone added'}
            </p>
          </div>

          <div className="md:ml-auto">
            {user.isAdmin ? (
              <Link to="/admin/dashboard">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="flex items-center gap-2 rounded-2xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-300 transition-all hover:bg-cyan-400/20"
                >
                  <ShieldCheck className="h-4 w-4" />
                  Admin Dashboard
                </motion.button>
              </Link>
            ) : (
              <div className="flex items-center gap-2 rounded-2xl border border-zinc-700 bg-zinc-900/60 px-5 py-3 text-sm font-semibold text-zinc-300">
                <LayoutDashboard className="h-4 w-4" />
                User Dashboard
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          className="mb-8 grid gap-4 md:grid-cols-3"
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          {/* Credits */}
          <div className="rounded-3xl border border-cyan-500/20 bg-[#0B1120]/80 p-6 backdrop-blur-xl">
            <CreditCard className="mb-3 h-6 w-6 text-cyan-300" />

            <h2 className="text-3xl font-bold text-cyan-300">
              ₹{user.credits?.toLocaleString('en-IN') || '0'}
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Credits
            </p>
          </div>

          {/* Tickets */}
          <div className="rounded-3xl border border-fuchsia-500/20 bg-[#0B1120]/80 p-6 backdrop-blur-xl">
            <Ticket className="mb-3 h-6 w-6 text-fuchsia-400" />

            <h2 className="text-3xl font-bold text-white">
              {confirmedTickets.length}
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Tickets Booked
            </p>
          </div>

          {/* Joined */}
          <div className="rounded-3xl border border-zinc-700 bg-[#0B1120]/80 p-6 backdrop-blur-xl">
            <Calendar className="mb-3 h-6 w-6 text-zinc-400" />

            <h2 className="text-xl font-bold text-white">
              {user.createdAt
                ? new Date(user.createdAt).toLocaleDateString('en-IN')
                : 'N/A'}
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Member Since
            </p>
          </div>
        </motion.div>

        {/* Profile + Wallet */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Profile Info */}
          <motion.div
            className="rounded-3xl border border-zinc-800 bg-[#0B1120]/80 p-6 backdrop-blur-xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                Profile Info
              </h2>

              <motion.button
                whileHover={{ scale: 1.1 }}
                className="rounded-full bg-zinc-800 p-2 text-zinc-400 hover:text-cyan-300"
              >
                <Edit3 className="h-4 w-4" />
              </motion.button>
            </div>

            <div className="space-y-5">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: user.email || 'N/A',
                },
                {
                  icon: Phone,
                  label: 'Phone',
                  value: user.phone || 'Not added',
                },
                {
                  icon: Calendar,
                  label: 'Joined',
                  value: user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString(
                        'en-IN',
                        {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        }
                      )
                    : 'N/A',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-800">
                    <item.icon className="h-5 w-5 text-cyan-300" />
                  </div>

                  <div>
                    <p className="text-xs text-zinc-500">
                      {item.label}
                    </p>

                    <p className="text-sm text-white">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Wallet */}
          <motion.div
            className="rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10 p-6 backdrop-blur-xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
          >
            <h2 className="text-xl font-bold text-white">
              Wallet
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              Available Balance
            </p>

            <h1 className="mt-3 text-5xl font-bold text-cyan-300">
              ₹{user.credits?.toLocaleString('en-IN') || '0'}
            </h1>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 flex items-center gap-2 rounded-2xl bg-cyan-400 px-6 py-3 font-semibold text-[#050816]"
            >
              <Plus className="h-4 w-4" />
              Add Credits
            </motion.button>
          </motion.div>
        </div>

        {/* Recent Tickets */}
        <motion.div
          className="mt-10"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
        >
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">
              Recent Tickets
            </h2>

            <Link
              to="/my-tickets"
              className="text-sm text-cyan-300 hover:underline"
            >
              View All →
            </Link>
          </div>

          <div className="space-y-4">
            {orderLoading ? (
              <LoadingScreen />
            ) : (
              (orders || [])
                .filter(Boolean)
                .slice(-2)
                .reverse()
                .map((order) => (
                  <div
                    key={order?._id}
                    className="flex flex-col gap-4 rounded-3xl border border-zinc-800 bg-[#0B1120]/80 p-5 backdrop-blur-xl transition-all hover:border-cyan-500/20 sm:flex-row sm:items-center sm:justify-between"
                  >
                    {/* Left */}
                    <div className="flex items-center gap-4">
                      <img
                        src={order.event?.eventImage}
                        alt={order.event?.title}
                        className="h-16 w-16 rounded-2xl object-cover"
                      />

                      <div>
                        <p className="font-semibold text-white">
                          {order?.event?.title}
                        </p>

                        <p className="text-xs text-zinc-400">
                          {order?.seats} seats •{' '}
                          {new Date(
                            order?.createdAt
                          ).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="flex flex-col gap-3 sm:items-end">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          order.status === 'confirmed'
                            ? 'bg-cyan-400/10 text-cyan-300'
                            : 'bg-red-500/10 text-red-400'
                        }`}
                      >
                        {order?.status || 'unknown'}
                      </span>

                      <p className="text-lg font-bold text-white">
                        ₹
                        {order?.billedAmount?.toLocaleString(
                          'en-IN'
                        ) || '0'}
                      </p>

                      {order?.status === 'confirm' && (
                        <Button
                          onClick={() => {
                            setSelectedOrder(order._id)
                            setOpen(true)
                          }}
                          color="red"
                          size="sm"
                          className="flex items-center gap-2 rounded-full px-4 py-2"
                        >
                          <TrashIcon className="h-4 w-4" />
                          Cancel
                        </Button>
                      )}
                    </div>
                  </div>
                ))
            )}
          </div>
        </motion.div>

        {/* Modal */}
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="w-[90%] max-w-sm rounded-3xl border border-zinc-800 bg-[#0B1120] p-6 text-center">
              <h2 className="text-xl font-bold text-white">
                Cancel Ticket?
              </h2>

              <p className="mt-2 text-sm text-zinc-400">
                Are you sure you want to cancel this ticket?
              </p>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-2xl bg-zinc-800 py-3 text-white"
                >
                  No
                </button>

                <button
                  onClick={confirmCancel}
                  className="flex-1 rounded-2xl bg-red-500 py-3 text-white"
                >
                  Yes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}