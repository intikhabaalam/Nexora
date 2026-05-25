import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {ArrowRight,Sparkles,Music,Palette,Cpu,Laugh,Film,Dumbbell,UtensilsCrossed,Star,} from "lucide-react";

import EventCard from "../components/EventCard";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getEvents } from "../features/event/eventSlice";

const categories = [
  "All",
  "Music",
  "Art",
  "Tech",
  "Comedy",
  "Film",
  "Sports",
  "Food",
];

const categoryIcons = {
  All: Sparkles,
  Music: Music,
  Art: Palette,
  Tech: Cpu,
  Comedy: Laugh,
  Film: Film,
  Sports: Dumbbell,
  Food: UtensilsCrossed,
};

const categoryCounts = {
  All: 48,
  Music: 12,
  Art: 8,
  Tech: 6,
  Comedy: 7,
  Film: 5,
  Sports: 4,
  Food: 6,
};

const chatMessages = [
  {
    _id: 1,
    role: "user",
    text: "Find me a music event this weekend 🎵",
  },
  {
    _id: 2,
    role: "assistant",
    text: "I found 3 events near you — Echoes Live, Bass Drop, and Jazz Night!",
  },
];

const comments = [
  {
    _id: 1,
    user: { name: "Aanya Sharma" },
    rating: 5,
    text: "Absolutely loved the experience! Found the event through AI recommendation and it was perfect.",
    event: { title: "Sunburn Festival 2024" },
  },
  {
    _id: 2,
    user: { name: "Rohan Mehta" },
    rating: 5,
    text: "Booking was seamless and the event was unforgettable.",
    event: { title: "TEDx Bangalore" },
  },
  {
    _id: 3,
    user: { name: "Priya Nair" },
    rating: 4,
    text: "The AI chat helped me discover events I never would have found.",
    event: { title: "Comedy Chaos Night" },
  },
];

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function Home() {
  const { events } = useSelector((state) => state.event);

  const dispatch = useDispatch();

  const featured = events?.filter((e) => e.isActive) || [];

  useEffect(() => {
    dispatch(getEvents(3));
  }, [dispatch]);

  return (
    <div className="min-h-screen overflow-hidden bg-[#030712] text-white">
      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-3xl" />

          <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-16 px-6 pt-32 lg:flex-row">
          {/* LEFT */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl"
            >
              <Sparkles className="h-4 w-4 text-cyan-400" />

              <span className="text-sm text-zinc-300">
                AI-Powered Event Discovery
              </span>
            </motion.div>

            <h1 className="mb-8 text-5xl font-black leading-[0.9] tracking-tight md:text-7xl lg:text-8xl xl:text-9xl">
              Discover Events <br />

              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                That Move You
              </span>
            </h1>

            <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-zinc-400 lg:mx-0">
              Experience concerts, workshops, tournaments, comedy nights,
              and unforgettable moments powered by intelligent AI
              recommendations.
            </p>

            <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
              <Link to="/events">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 px-8 py-4 font-semibold text-white shadow-2xl shadow-violet-500/20"
                >
                  Explore Events
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </Link>

              <a href="#how-it-works">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl transition-all hover:border-cyan-400/40 hover:bg-cyan-500/10"
                >
                  How It Works
                </motion.button>
              </a>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            className="relative hidden h-[500px] w-[420px] lg:block"
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {featured.map((ev, i) => (
              <motion.div
                key={ev._id}
                className="absolute w-72 overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-2xl"
                style={{
                  top: `${60 + i * 100}px`,
                  left: `${i * 50}px`,
                  rotate:
                    i === 0
                      ? "-6deg"
                      : i === 1
                      ? "3deg"
                      : "-2deg",
                  zIndex: 3 - i,
                }}
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <img
                  src={ev.eventImage}
                  alt={ev.title}
                  className="h-44 w-full object-cover"
                />

                <div className="p-5">
                  <p className="text-xs uppercase tracking-wider text-cyan-400">
                    {ev.eventArtistName}
                  </p>

                  <h3 className="mt-2 text-lg font-bold text-white">
                    {ev.title}
                  </h3>

                  <p className="mt-4 text-2xl font-bold text-white">
                    ₹{ev.ticketPrice?.toLocaleString("en-IN")}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* TICKER */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-white/10 bg-black/20 py-5 backdrop-blur-xl">
          <motion.div
            className="flex gap-4 whitespace-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...categories, ...categories, ...categories].map(
              (cat, i) => (
                <span
                  key={i}
                  className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-zinc-300"
                >
                  {cat}
                </span>
              )
            )}
          </motion.div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            className="mb-16 text-center"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-black tracking-tight text-white md:text-6xl">
              Trending Events
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-zinc-400">
              Explore the hottest events happening around you right now.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
          >
            {featured.map((ev, i) => (
              <motion.div key={ev._id} variants={fadeUp}>
                <EventCard event={ev} index={i} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h2
            className="mb-16 text-center text-4xl font-black tracking-tight md:text-6xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            How It Works
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-3"
          >
            {[
              {
                num: "01",
                title: "Browse Events",
                desc: "Discover curated events tailored to your interests.",
              },
              {
                num: "02",
                title: "Book Tickets",
                desc: "Reserve your seat instantly with seamless booking.",
              },
              {
                num: "03",
                title: "Enjoy Experience",
                desc: "Attend and enjoy unforgettable real-world moments.",
              },
            ].map((step) => (
              <motion.div
                key={step.num}
                variants={fadeUp}
                whileHover={{ y: -10 }}
                className="group rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl transition-all duration-500 hover:border-cyan-400/30"
              >
                <span className="text-6xl font-black text-white/10">
                  {step.num}
                </span>

                <h3 className="mt-5 text-2xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-4 leading-relaxed text-zinc-400">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* AI CHAT */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative flex flex-col items-center gap-12 overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl md:flex-row md:p-14"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-transparent to-cyan-500/10" />

            <div className="relative z-10 flex-1">
              <h2 className="mb-5 text-4xl font-black leading-tight md:text-5xl">
                Ask Nexora AI <br />

                <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                  Anything
                </span>
              </h2>

              <p className="mb-8 max-w-xl text-lg text-zinc-400">
                Find events, get smart recommendations, and discover
                experiences through AI conversation.
              </p>

              <Link to="/ai-chat">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="rounded-2xl bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 px-8 py-4 font-semibold text-white shadow-xl shadow-violet-500/20"
                >
                  Try AI Chat
                </motion.button>
              </Link>
            </div>

            {/* CHAT UI */}
            <div className="relative z-10 w-full max-w-md rounded-[32px] border border-white/10 bg-black/20 p-5 backdrop-blur-2xl">
              {chatMessages.map((msg) => (
                <div
                  key={msg._id}
                  className={`mb-4 flex ${
                    msg.role === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-violet-600 to-cyan-500 text-white"
                        : "bg-white/10 text-zinc-300"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              <div className="mt-4 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-zinc-500">
                Ask AI about events...
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h2
            className="mb-16 text-center text-4xl font-black tracking-tight md:text-6xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Explore Categories
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6 md:grid-cols-4"
          >
            {categories.map((cat) => {
              const Icon = categoryIcons[cat];

              return (
                <motion.div
                  key={cat}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  className="group rounded-[32px] border border-white/10 bg-white/5 p-7 text-center backdrop-blur-2xl transition-all duration-500 hover:border-cyan-400/30 hover:bg-cyan-500/5"
                >
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5">
                    <Icon className="h-6 w-6 text-cyan-400" />
                  </div>

                  <h3 className="text-lg font-bold text-white">
                    {cat}
                  </h3>

                  <p className="mt-2 text-sm text-zinc-500">
                    {categoryCounts[cat]} Events
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="pb-32 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <motion.h2
            className="mb-16 text-center text-4xl font-black tracking-tight md:text-6xl"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            What People Say
          </motion.h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-3"
          >
            {comments.map((c) => {
              const initials = c.user.name
                .split(" ")
                .map((n) => n[0])
                .join("");

              return (
                <motion.div
                  key={c._id}
                  variants={fadeUp}
                  whileHover={{ y: -8 }}
                  className="rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-2xl transition-all duration-500"
                >
                  <div className="mb-5 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < c.rating
                            ? "fill-cyan-400 text-cyan-400"
                            : "text-zinc-600"
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mb-6 leading-relaxed text-zinc-300">
                    "{c.text}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 font-bold text-white">
                      {initials}
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">
                        {c.user.name}
                      </h4>

                      <p className="text-sm text-zinc-500">
                        {c.event.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}