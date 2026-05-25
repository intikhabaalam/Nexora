import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Calendar,
  Users,
  ShoppingBag,
  Tag,
  Star,
  LogOut,
  X,
  ExternalLink,
  User,
} from 'lucide-react'

import { useDispatch, useSelector } from 'react-redux'
import { logoutUser } from '../features/auth/authSlice'

const navItems = [
  {
    icon: LayoutDashboard,
    label: 'Dashboard',
    path: '/admin/dashboard',
  },
  {
    icon: Calendar,
    label: 'Events',
    path: '/admin/events',
  },
  {
    icon: Users,
    label: 'Users',
    path: '/admin/users',
  },
  {
    icon: ShoppingBag,
    label: 'Orders',
    path: '/admin/orders',
  },
  {
    icon: Tag,
    label: 'Coupons',
    path: '/admin/coupons',
  },
  {
    icon: Star,
    label: 'Ratings',
    path: '/admin/ratings',
  },
]

export default function AdminSidebar({
  mobileOpen,
  setMobileOpen,
}) {
  const { user } = useSelector((state) => state.auth)

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const isActive = (path) =>
    location.pathname === path ||
    (path === '/admin/dashboard' &&
      location.pathname === '/admin')

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
    : 'A'

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate('/')
  }

  const sidebarContent = (
    <>
      {/* Top */}
      <div className="flex items-center justify-between border-b border-cyan-500/10 px-6 py-6">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="text-2xl font-bold tracking-wide text-white"
          >
            <span className="text-cyan-400">●</span>
            Nexora
          </Link>

          <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            Admin
          </span>
        </div>

        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-800 hover:text-white md:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-6">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.path)

          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`group flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-all duration-300 ${
                active
                  ? 'bg-cyan-400 text-[#050816] shadow-lg shadow-cyan-400/20'
                  : 'text-zinc-400 hover:bg-[#111827] hover:text-cyan-300'
              }`}
            >
              <Icon
                className={`h-5 w-5 transition-transform duration-300 ${
                  active
                    ? ''
                    : 'group-hover:scale-110'
                }`}
              />

              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="border-t border-cyan-500/10 p-4">
        {/* User Panel */}
        <Link
          to="/profile"
          onClick={() => setMobileOpen(false)}
          className="mb-3 flex items-center gap-3 rounded-2xl border border-zinc-800 bg-[#111827] px-4 py-3 text-sm text-zinc-400 transition-all hover:border-cyan-400/30 hover:text-cyan-300"
        >
          <User className="h-4 w-4" />

          <span>View as User</span>

          <ExternalLink className="ml-auto h-3 w-3" />
        </Link>

        {/* User */}
        <div className="flex items-center gap-3 rounded-2xl bg-[#111827] p-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-400/10 text-sm font-bold text-cyan-300">
            {initials}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {user?.name || 'Admin'}
            </p>

            <p className="truncate text-xs text-zinc-500">
              {user?.email || 'admin@gmail.com'}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-xl p-2 text-zinc-500 transition-all hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  )

  return (
    <>
      {/* Desktop */}
      <motion.aside
        initial={{ x: -260 }}
        animate={{ x: 0 }}
        transition={{
          duration: 0.4,
          ease: 'easeOut',
        }}
        className="fixed left-0 top-0 z-40 hidden h-screen w-72 flex-col border-r border-cyan-500/10 bg-[#050816] md:flex"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{
                type: 'spring',
                bounce: 0,
                duration: 0.4,
              }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-cyan-500/10 bg-[#050816] md:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}