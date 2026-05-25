import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Ticket,
  Menu,
  X,
  Coins,
  Sparkles,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser, getMe } from "../features/auth/authSlice";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Events", path: "/events" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const filteredLinks = user
    ? [
        ...navLinks,
        { label: "My Tickets", path: "/my-tickets" },
        { label: "My Coupons", path: "/my-coupons" },
        { label: "Profile", path: "/profile" },
        ...(user.isAdmin ? [{ label: "Admin", path: "/admin" }] : []),
      ]
    : navLinks;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (user?.token) {
      dispatch(getMe());
    }
  }, [dispatch]);

  if (location.pathname.startsWith("/admin")) return null;

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-4 left-1/2 z-50 w-[95%] max-w-7xl -translate-x-1/2 rounded-2xl border transition-all duration-300 ${
          scrolled
            ? "border-white/10 bg-[#0B1120]/80 backdrop-blur-2xl shadow-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 via-blue-500 to-cyan-400 shadow-lg shadow-violet-500/30">
              <Sparkles className="h-5 w-5 text-white" />
            </div>

            <div>
              <h1 className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-xl font-bold text-transparent">
                Nexora
              </h1>

              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">
                AI Event Platform
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-2 backdrop-blur-xl md:flex">
            {filteredLinks.map((link) => {
              const active = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    active
                      ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white shadow-lg"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="hidden items-center gap-3 md:flex">
            {/* Search */}
            <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition-all duration-300 hover:border-violet-500/40 hover:bg-violet-500/10 hover:text-white">
              <Search className="h-5 w-5" />
            </button>

            {/* Tickets */}
            <Link
              to="/my-tickets"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-400 transition-all duration-300 hover:border-cyan-500/40 hover:bg-cyan-500/10 hover:text-white"
            >
              <Ticket className="h-5 w-5" />
            </Link>

            {/* Credits */}
            {user && (
              <div className="flex items-center gap-2 rounded-xl border border-[#C8F135]/20 bg-[#C8F135]/10 px-4 py-2 text-sm font-semibold text-[#C8F135]">
                <Coins className="h-4 w-4" />
                ₹{user?.credits?.toLocaleString("en-IN") || 0}
              </div>
            )}

            {/* User */}
            {user ? (
              <>
                <Link
                  to="/profile"
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2 transition-all duration-300 hover:border-white/20"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-500 font-bold text-white">
                    {user?.name?.charAt(0)}
                  </div>

                  <div>
                    <p className="text-sm font-medium text-white">
                      {user?.name}
                    </p>

                    <p className="text-xs text-zinc-500">
                      Welcome back
                    </p>
                  </div>
                </Link>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20"
                >
                  Logout
                </motion.button>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
                >
                  Login
                </Link>

                <Link to="/register">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20"
                  >
                    Get Started
                  </motion.button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed inset-0 z-40 bg-[#030712]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col items-center justify-center gap-6 pt-32">
              {filteredLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`text-2xl font-semibold ${
                    location.pathname === link.path
                      ? "text-cyan-400"
                      : "text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {user ? (
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileOpen(false);
                  }}
                  className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-8 py-3 font-semibold text-white"
                >
                  Logout
                </button>
              ) : (
                <Link to="/login">
                  <button className="mt-6 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-8 py-3 font-semibold text-white">
                    Login
                  </button>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}