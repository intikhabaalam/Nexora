import { motion } from 'framer-motion'
import {
  Calendar,
  MapPin,
  Users,
  QrCode,
} from 'lucide-react'

import { Link } from 'react-router-dom'

export default function TicketCard({
  ticket,
  index = 0,
}) {
  const { event } = ticket

  const isConfirmed =
    ticket.status === 'confirmed'

  return (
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
        duration: 0.5,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
      whileHover={{
        y: -6,
        scale: 1.01,
      }}
      className="group flex flex-col overflow-hidden rounded-[32px] border border-cyan-400/20 bg-[#0F172A]/95 shadow-[0_0_35px_rgba(34,211,238,0.06)] backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/40 hover:shadow-[0_0_60px_rgba(34,211,238,0.18)] lg:flex-row"
    >
      {/* Image */}
      <div className="relative h-52 w-full shrink-0 overflow-hidden lg:h-auto lg:w-64">

        <img
          src={event.eventImage}
          alt={event.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/20 to-transparent lg:bg-gradient-to-r" />

        {/* Glow */}
        <div className="absolute inset-0 bg-cyan-400/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      </div>

      {/* Divider */}
      <div className="hidden items-center lg:flex">
        <div className="h-[85%] border-l border-dashed border-cyan-400/20" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between gap-6 p-6 lg:flex-row lg:items-center">

        {/* Left */}
        <div className="flex-1">

          <Link to={`/events/${event._id}`}>

            <h3 className="mb-2 text-2xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-300">
              {event.title}
            </h3>

          </Link>

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
            {event.eventArtistName}
          </p>

          {/* Info */}
          <div className="flex flex-wrap gap-4 text-sm text-zinc-400">

            <div className="flex items-center gap-2 rounded-xl bg-cyan-400/5 px-3 py-2">

              <Calendar className="h-4 w-4 text-cyan-300" />

              <span>
                {new Date(
                  event.eventDate
                ).toLocaleDateString(
                  'en-IN',
                  {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }
                )}
              </span>

            </div>

            <div className="flex items-center gap-2 rounded-xl bg-cyan-400/5 px-3 py-2">

              <MapPin className="h-4 w-4 text-cyan-300" />

              <span>
                {event.eventLocation}
              </span>

            </div>

            <div className="flex items-center gap-2 rounded-xl bg-cyan-400/5 px-3 py-2">

              <Users className="h-4 w-4 text-cyan-300" />

              <span>
                {ticket.seats}{' '}
                {ticket.seats > 1
                  ? 'seats'
                  : 'seat'}
              </span>

            </div>

          </div>
        </div>

        {/* Divider */}
        <div className="hidden items-center lg:flex">
          <div className="h-24 border-l border-dashed border-cyan-400/20" />
        </div>

        {/* Right */}
        <div className="flex flex-row items-center justify-between gap-5 lg:flex-col lg:items-end">

          {/* Status */}
          <span
            className={`rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] shadow-lg ${
              isConfirmed
                ? 'bg-cyan-400/10 text-cyan-300'
                : 'bg-red-500/10 text-red-400'
            }`}
          >
            {ticket.status}
          </span>

          {/* Price */}
          <div className="text-right">

            <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Total Paid
            </p>

            <h2 className="text-3xl font-black text-white">
              ₹
              {ticket.billedAmount.toLocaleString(
                'en-IN'
              )}
            </h2>

          </div>

          {/* QR */}
          <motion.div
            whileHover={{
              scale: 1.05,
            }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/5 shadow-[0_0_25px_rgba(34,211,238,0.08)]"
          >
            <QrCode className="h-8 w-8 text-cyan-300" />
          </motion.div>

          {/* Cancel */}
          {isConfirmed && (
            <motion.button
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="rounded-2xl border border-cyan-400/20 bg-cyan-400/5 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-cyan-300 transition-all duration-300 hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400"
            >
              Cancel Ticket
            </motion.button>
          )}

        </div>
      </div>
    </motion.div>
  )
}