import { motion, AnimatePresence } from "framer-motion";
import {
  Ticket,
  CheckCircle2,
  XCircle,
  Sparkles,
  ArrowRight,
} from "lucide-react";

import TicketCard from "../components/TicketCard";
import LoadingScreen from "../components/LoadingScreen";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";

import { getTickets } from "../features/orders/orderSlice";
import { toast } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";

const tabs = ["All", "Confirmed", "Cancelled"];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function MyTickets() {
  const {
    orders,
    orderLoading,
    orderError,
    orderErrorMessage,
  } = useSelector((state) => state.order);

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("All");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    dispatch(getTickets());
  }, [dispatch]);

  useEffect(() => {
    if (orderError && orderErrorMessage) {
      toast.error(orderErrorMessage, {
        position: "top-center",
        theme: "dark",
      });
    }
  }, [orderError, orderErrorMessage]);

  if (orderLoading) {
    return <LoadingScreen text={"Loading Your Tickets"} />;
  }

  const sortedOrders = [...(orders || [])]
    .filter((ticket) => {
      if (activeTab === "All") return true;
      if (activeTab === "Confirmed")
        return ticket.status === "confirm";
      if (activeTab === "Cancelled")
        return ticket.status === "cancelled";
      return true;
    })
    .sort((a, b) => {
      if (a.status === "confirm" && b.status !== "confirm")
        return -1;

      if (a.status !== "confirm" && b.status === "confirm")
        return 1;

      return (
        new Date(b.createdAt) - new Date(a.createdAt)
      );
    });

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030712] pb-20 pt-32 text-white">
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-[450px] w-[450px] rounded-full bg-violet-600/20 blur-3xl" />

        <div className="absolute bottom-[-10%] right-[-10%] h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:28px_28px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* HEADER */}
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
            duration: 0.6,
          }}
          className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between"
        >
          {/* LEFT */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-cyan-400" />

              <span className="text-sm text-zinc-300">
                Your Event Journey
              </span>
            </div>

            <h1 className="text-5xl font-black tracking-tight md:text-6xl">
              My{" "}
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Tickets
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-lg text-zinc-400">
              Manage all your booked events and upcoming
              experiences in one place.
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <p className="text-sm text-zinc-500">
                Total Tickets
              </p>

              <h3 className="mt-2 text-3xl font-black text-white">
                {orders?.length || 0}
              </h3>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <p className="text-sm text-zinc-500">
                Confirmed
              </p>

              <h3 className="mt-2 flex items-center gap-2 text-3xl font-black text-cyan-400">
                <CheckCircle2 className="h-6 w-6" />

                {
                  orders?.filter(
                    (t) => t.status === "confirm"
                  ).length
                }
              </h3>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <p className="text-sm text-zinc-500">
                Cancelled
              </p>

              <h3 className="mt-2 flex items-center gap-2 text-3xl font-black text-red-400">
                <XCircle className="h-6 w-6" />

                {
                  orders?.filter(
                    (t) => t.status === "cancelled"
                  ).length
                }
              </h3>
            </div>
          </div>
        </motion.div>

        {/* FILTER TABS */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.1,
          }}
          className="mb-10 flex flex-wrap gap-3"
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab)}
              whileHover={{
                y: -2,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className={`rounded-2xl px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? "bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/20"
                  : "border border-white/10 bg-white/5 text-zinc-400 backdrop-blur-xl hover:border-cyan-400/40 hover:text-white"
              }`}
            >
              {tab}
            </motion.button>
          ))}
        </motion.div>

        {/* TICKETS */}
        {sortedOrders.length > 0 ? (
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            <AnimatePresence>
              {sortedOrders.map((ticket, i) => (
                <motion.div
                  key={ticket._id}
                  variants={fadeUp}
                  layout
                >
                  <TicketCard ticket={ticket} index={i} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="flex flex-col items-center justify-center rounded-[36px] border border-white/10 bg-white/5 px-6 py-24 text-center backdrop-blur-2xl"
          >
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-r from-violet-600/20 to-cyan-500/20">
              <Ticket className="h-10 w-10 text-cyan-400" />
            </div>

            <h2 className="text-3xl font-black text-white">
              No Tickets Found
            </h2>

            <p className="mt-4 max-w-md text-zinc-400">
              Looks like you haven’t booked any events yet.
              Explore amazing experiences on Nexora.
            </p>

            <Link to="/events">
              <motion.button
                whileHover={{
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="mt-8 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 px-8 py-4 font-semibold text-white shadow-2xl shadow-cyan-500/20"
              >
                Explore Events
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}