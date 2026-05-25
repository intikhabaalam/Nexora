import { motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { getAllOrders } from '../../features/admin/adminSlice'
import LoadingScreen from '../../components/LoadingScreen'
import { toast } from 'react-toastify'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
}

const statusColors = {
  confirmed: 'bg-cyan-400/10 text-cyan-300',
  cancelled: 'bg-red-500/10 text-red-400',
  pending: 'bg-yellow-500/10 text-yellow-300',
}

export default function AdminOrders() {

  const {
    orders = [],
    adminLoading,
    adminErrorMessage,
    adminError
  } = useSelector(state => state.admin)

  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getAllOrders())
  }, [dispatch])

  useEffect(() => {
    if (adminError && adminErrorMessage) {
      toast.error(adminErrorMessage, { theme: "dark" })
    }
  }, [adminError, adminErrorMessage])

  if (adminLoading) return <LoadingScreen />

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4"
    >

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white">Orders</h1>
        <p className="text-zinc-400 text-sm">
          {orders.length} total orders
        </p>
      </div>

      {/* Table Container */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="rounded-2xl border border-cyan-400/20 bg-[#0F172A]/90 overflow-x-auto"
      >

        <table className="w-full text-sm">

          {/* Head */}
          <thead className="text-cyan-300 border-b border-cyan-400/20">
            <tr>
              <th className="p-4 text-left">Order ID</th>
              <th className="p-4 text-left">User</th>
              <th className="p-4 text-left">Event</th>
              <th className="p-4 text-left">Seats</th>
              <th className="p-4 text-left">Amount</th>
              <th className="p-4 text-left">Discount</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Date</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {orders.map((order) => (
              <tr
                key={order._id}
                className="border-b border-cyan-400/10 hover:bg-cyan-400/5 transition"
              >

                <td className="p-4 font-mono text-xs text-zinc-400">
                  {order._id}
                </td>

                <td className="p-4 text-white">
                  {order.user?.name || 'N/A'}
                </td>

                <td className="p-4 text-zinc-300">
                  {order.event?.title || 'N/A'}
                </td>

                <td className="p-4 text-zinc-400">
                  {order.seats}
                </td>

                <td className="p-4 text-white font-semibold">
                  ₹{order.billedAmount?.toLocaleString('en-IN')}
                </td>

                <td className="p-4">
                  {order.isDiscounted ? (
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-bold text-cyan-300">
                      Yes
                    </span>
                  ) : (
                    <span className="text-xs text-zinc-500">No</span>
                  )}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      statusColors[order.status] ||
                      'bg-zinc-700/50 text-zinc-400'
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="p-4 text-zinc-400">
                  {new Date(order.createdAt).toLocaleDateString('en-IN')}
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </motion.div>

    </motion.div>
  )
}