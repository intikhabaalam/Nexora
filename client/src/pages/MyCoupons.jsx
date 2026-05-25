import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Ticket, Sparkles } from 'lucide-react'
import axios from 'axios'
import { useSelector } from 'react-redux'
import LoadingScreen from '../components/LoadingScreen'
import { toast } from 'react-toastify'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
}

export default function MyCoupons() {
  const { user } = useSelector((state) => state.auth)
  const [coupons, setCoupons] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`
          }
        }
        const { data } = await axios.get('/api/coupons/my-coupons', config)
        setCoupons(data)
      } catch (error) {
        toast.error('Failed to load coupons', { theme: 'dark' })
      } finally {
        setLoading(false)
      }
    }

    if (user && user.token) {
      fetchCoupons()
    }
  }, [user])

  if (loading) return <LoadingScreen />

  return (
    <div className="min-h-screen bg-[#030712] text-white pt-28 px-6 pb-10 md:px-10 relative overflow-hidden">

      {/* Background blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-3xl" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-cyan-400" />
            <span className="text-sm text-zinc-300">Your Rewards</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white md:text-5xl flex items-center gap-3">
            My{' '}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Coupons
            </span>
          </h1>
          <p className="text-zinc-500 text-sm mt-3">
            View all the exclusive coupons assigned to your account.
          </p>
        </motion.div>

        {coupons.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-zinc-500 mt-20"
          >
            <Ticket className="mx-auto mb-4 opacity-30 text-violet-400" size={48} />
            <p>You don't have any coupons right now.</p>
          </motion.div>
        ) : (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {coupons.map((coupon) => (
              <motion.div
                key={coupon._id}
                whileHover={{ y: -6 }}
                className="relative p-6 rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-2xl overflow-hidden group hover:border-cyan-400/40 transition duration-300"
              >
                {/* Card inner glow */}
                <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-gradient-to-br from-violet-600/5 via-transparent to-cyan-500/5" />
                <div className="absolute -right-10 -top-10 w-32 h-32 bg-cyan-400/10 rounded-full blur-2xl group-hover:bg-cyan-400/20 transition duration-500" />

                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div>
                    <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">Coupon Code</p>
                    <h3 className="text-2xl font-black font-mono text-white tracking-wider">
                      {coupon.couponCode}
                    </h3>
                  </div>
                  <div className="bg-gradient-to-r from-violet-500/20 to-cyan-500/20 border border-violet-400/30 text-violet-300 px-3 py-1 rounded-full text-sm font-bold">
                    {coupon.couponDiscount}% OFF
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 relative z-10">
                  <p className="text-sm text-zinc-400">
                    Status:{' '}
                    <span className="text-cyan-400 font-bold ml-1">Available</span>
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>
    </div>
  )
}