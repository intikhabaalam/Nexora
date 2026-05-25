import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  Lock,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import LoadingScreen from "../components/LoadingScreen";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { registerUser } from "../features/auth/authSlice";
import { toast } from "react-toastify";

export default function Register() {
  const { user, isLoading, isError, message } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirm: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm) {
      return toast.error("Passwords do not match");
    }

    dispatch(registerUser(formData));
  };

  useEffect(() => {
    if (user) {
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

  const fields = [
    {
      icon: User,
      label: "Full Name",
      type: "text",
      placeholder: "John Doe",
      name: "name",
    },
    {
      icon: Mail,
      label: "Email Address",
      type: "email",
      placeholder: "john@example.com",
      name: "email",
    },
    {
      icon: Phone,
      label: "Phone Number",
      type: "tel",
      placeholder: "+91 9876543210",
      name: "phone",
    },
    {
      icon: Lock,
      label: "Password",
      type: "password",
      placeholder: "••••••••",
      name: "password",
    },
    {
      icon: ShieldCheck,
      label: "Confirm Password",
      type: "password",
      placeholder: "••••••••",
      name: "confirm",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-3xl" />

        <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <div className="relative z-10 flex min-h-screen">
        {/* LEFT */}
        <div className="hidden flex-1 flex-col justify-center px-20 lg:flex">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-xl"
          >
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 via-blue-500 to-cyan-400 shadow-2xl shadow-violet-500/30">
                <Sparkles className="h-7 w-7 text-white" />
              </div>

              <div>
                <h1 className="text-3xl font-bold">Nexora</h1>

                <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">
                  AI Event Platform
                </p>
              </div>
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 text-6xl font-black leading-tight"
            >
              Discover <br />

              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Events That
              </span>

              <br />

              Move You.
            </motion.h2>

            <p className="mb-12 max-w-lg text-lg leading-relaxed text-zinc-400">
              Join thousands of users exploring premium events,
              concerts, tournaments, and unforgettable experiences
              powered by AI.
            </p>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-5">
              {[
                { value: "12K+", label: "Tickets Sold" },
                { value: "480+", label: "Events" },
                { value: "24/7", label: "AI Support" },
              ].map((item) => (
                <motion.div
                  whileHover={{ y: -5 }}
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                >
                  <h3 className="mb-2 text-3xl font-bold text-cyan-400">
                    {item.value}
                  </h3>

                  <p className="text-sm text-zinc-400">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-1 items-center justify-center px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-md"
          >
            {/* MOBILE LOGO */}
            <Link
              to="/"
              className="mb-10 flex items-center gap-3 lg:hidden"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500">
                <Sparkles className="h-5 w-5 text-white" />
              </div>

              <div>
                <h1 className="text-xl font-bold">Nexora</h1>

                <p className="text-xs uppercase tracking-widest text-zinc-500">
                  AI Platform
                </p>
              </div>
            </Link>

            {/* CARD */}
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">
              <div className="mb-8">
                <h2 className="mb-2 text-4xl font-bold">
                  Create Account
                </h2>

                <p className="text-zinc-400">
                  Start your journey with Nexora today.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {fields.map((field) => (
                  <div key={field.name}>
                    <label className="mb-2 block text-sm text-zinc-400">
                      {field.label}
                    </label>

                    <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 px-5 py-4 transition-all duration-300 focus-within:border-violet-500/50 focus-within:bg-white/5">
                      <field.icon className="h-5 w-5 text-zinc-500 transition-colors group-focus-within:text-violet-400" />

                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-600"
                      />
                    </div>
                  </div>
                ))}

                {/* BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="mt-3 w-full rounded-2xl bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 py-4 text-sm font-bold tracking-wide text-white shadow-2xl shadow-violet-500/20"
                >
                  Create Your Account
                </motion.button>
              </form>

              {/* LOGIN */}
              <p className="mt-8 text-center text-sm text-zinc-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-cyan-400 hover:text-cyan-300"
                >
                  Login
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}