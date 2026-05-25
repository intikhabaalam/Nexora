import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Lock,
  Chrome,
  Apple,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import { loginUser } from "../features/auth/authSlice";
import { toast } from "react-toastify";
import LoadingScreen from "../components/LoadingScreen";

export default function Login() {
  const { user, isLoading, isError, message } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser(formData));
  };

  useEffect(() => {
    if (!user) return;

    if (user.isAdmin) {
      navigate("/admin");
    } else {
      navigate("/profile");
    }

    if (isError && message) {
      toast.error(message, {
        position: "top-center",
        theme: "dark",
      });
    }
  }, [user, isError, message]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-3xl" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      {/* LEFT SIDE */}
     <div className="relative hidden w-1/2 items-center justify-center overflow-hidden border-r border-white/10 lg:flex pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-xl px-12"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-cyan-400" />

            <span className="text-sm text-zinc-300">
              AI Powered Event Platform
            </span>
          </div>

          <h1 className="text-6xl font-black leading-[0.95] tracking-tight">
            Welcome Back To <br />

            <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Nexora
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-400">
            Discover concerts, tournaments, workshops, comedy nights,
            and unforgettable experiences powered by AI.
          </p>

          {/* CARDS */}
          <div className="mt-12 grid grid-cols-2 gap-5">
            {[
              "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
              "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
              "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800",
              "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?w=800",
            ].map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.3 + i * 0.1,
                }}
                whileHover={{
                  y: -6,
                }}
                className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl"
              >
                <img
                  src={img}
                  alt="event"
                  className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE */}
      <div className="relative z-10 flex flex-1 items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-md"
        >
          {/* LOGO */}
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-xl font-black text-white shadow-lg shadow-cyan-500/20">
              N
            </div>

            <span className="text-3xl font-black tracking-tight">
              Nexora
            </span>
          </Link>

          {/* HEADER */}
          <div className="mb-8">
            <h2 className="text-4xl font-black tracking-tight text-white">
              Sign In
            </h2>

            <p className="mt-3 text-zinc-400">
              Login to continue your event journey.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-400">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl transition-all duration-300 focus-within:border-cyan-400/50 focus-within:bg-white/[0.07]">
                <Mail className="h-5 w-5 text-zinc-500" />

                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-400">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl transition-all duration-300 focus-within:border-cyan-400/50 focus-within:bg-white/[0.07]">
                <Lock className="h-5 w-5 text-zinc-500" />

                <input
                  type="password"
                  name="password"
                  value={password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
                />
              </div>
            </div>

            {/* OPTIONS */}
            <div className="flex items-center justify-between">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-400">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-white/10 bg-transparent accent-cyan-400"
                />

                Remember me
              </label>

              <button
                type="button"
                className="text-sm text-cyan-400 transition hover:text-cyan-300"
              >
                Forgot Password?
              </button>
            </div>

            {/* LOGIN BTN */}
            <motion.button
              type="submit"
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 py-4 font-semibold text-white shadow-2xl shadow-cyan-500/20"
            >
              Sign In
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </form>

          {/* DIVIDER */}
          <div className="my-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10" />

            <span className="text-xs uppercase tracking-wider text-zinc-500">
              OR CONTINUE WITH
            </span>

            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* SOCIALS */}
          <div className="grid grid-cols-2 gap-4">
            <motion.button
              whileHover={{
                y: -3,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 py-4 font-medium text-white backdrop-blur-xl transition-all hover:border-cyan-400/40 hover:bg-cyan-500/5"
            >
              <Chrome className="h-5 w-5" />
              Google
            </motion.button>

            <motion.button
              whileHover={{
                y: -3,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 py-4 font-medium text-white backdrop-blur-xl transition-all hover:border-cyan-400/40 hover:bg-cyan-500/5"
            >
              <Apple className="h-5 w-5" />
              Apple
            </motion.button>
          </div>

          {/* FOOTER */}
          <p className="mt-10 text-center text-sm text-zinc-500">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-cyan-400 transition hover:text-cyan-300"
            >
              Create Account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}