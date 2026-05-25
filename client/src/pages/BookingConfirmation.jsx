import { motion } from "framer-motion";
import { CheckCircle, ArrowLeft, Shield, Download, MapPin, Calendar, Clock, Users, Sparkles } from "lucide-react";
import { Link, useParams, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function BookingConfirmation() {

    const { eid } = useParams();
    const location = useLocation();
    const { ticketCount = 1, coupon: stateCoupon } = location.state || {};

    const { event } = useSelector(state => state.event);
    const { coupon: reduxCoupon } = useSelector(state => state.order);

    const activeCoupon = stateCoupon || reduxCoupon;
    const events = event && event._id === eid ? event : null;

    if (!events) {
        return (
            <div className="min-h-screen bg-[#030712] flex items-center justify-center">
                <div className="text-center">
                    <p className="text-white text-xl mb-4">No booking details found</p>
                    <Link to="/events" className="text-cyan-400 hover:underline">Go back to events</Link>
                </div>
            </div>
        );
    }

    const seats = ticketCount;
    const subtotal = (events.ticketPrice || 0) * seats;
    const discountRate = activeCoupon?.couponDiscount || 0;
    const discount = Math.round((subtotal * discountRate) / 100);
    const total = subtotal - discount;

    return (
        <div className="min-h-screen bg-[#030712] relative overflow-hidden">

            {/* Background blobs */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <div className="absolute left-[-10%] top-[-10%] h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-3xl" />
                <div className="absolute bottom-[-20%] right-[-10%] h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-3xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-4 pt-28 pb-10">

                {/* Back Button */}
                <Link to="/events">
                    <motion.button
                        whileHover={{ x: -4 }}
                        className="flex items-center gap-2 text-zinc-400 border border-white/10 bg-white/5 px-4 py-2 rounded-full text-sm mb-8 hover:border-cyan-400/50 hover:text-cyan-400 transition-all duration-300 backdrop-blur-xl"
                    >
                        <ArrowLeft size={15} /> Back to Events
                    </motion.button>
                </Link>

                {/* Success Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col items-center text-center mb-10"
                >
                    <motion.div
                        animate={{ boxShadow: ["0 0 0 0 rgba(139,92,246,0.4)", "0 0 0 20px rgba(139,92,246,0)", "0 0 0 0 rgba(139,92,246,0.4)"] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-20 h-20 rounded-full border-2 border-violet-400 flex items-center justify-center mb-4 bg-violet-500/10"
                    >
                        <CheckCircle size={36} className="text-violet-400" />
                    </motion.div>

                    <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 backdrop-blur-xl">
                        <Sparkles className="h-4 w-4 text-cyan-400" />
                        <span className="text-sm text-zinc-300">Booking Successful</span>
                    </div>

                    <h1 className="text-3xl font-black tracking-tight text-white md:text-4xl">
                        Booking{' '}
                        <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            Confirmed!
                        </span>
                    </h1>
                    <p className="text-zinc-400 mt-2">Your tickets have been booked. See you at the event!</p>
                </motion.div>

                {/* Ticket Card */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl overflow-hidden mb-5"
                >
                    {/* Inner glow */}
                    <div className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-br from-violet-600/5 via-transparent to-cyan-500/5" />

                    <div className="flex flex-col sm:flex-row">
                        <img
                            src={events.eventImage}
                            alt={events.title}
                            loading="lazy"
                            className="w-full sm:w-52 h-52 object-cover"
                        />
                        <div className="p-6 flex-1">
                            <h2 className="text-xl font-black text-white">{events.title}</h2>
                            <p className="text-cyan-400 text-sm font-semibold mb-4">{events.eventArtistName}</p>
                            <div className="grid grid-cols-2 gap-4">
                                {[
                                    { icon: <Calendar size={14} />, label: "Date", val: new Date(events.eventDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) },
                                    { icon: <Clock size={14} />, label: "Duration", val: events.duration },
                                    { icon: <MapPin size={14} />, label: "Venue", val: events.eventLocation },
                                    { icon: <Users size={14} />, label: "Seats", val: `${seats} Seat${seats > 1 ? "s" : ""}` },
                                ].map((d) => (
                                    <div key={d.label}>
                                        <p className="text-zinc-500 text-xs uppercase tracking-wider mb-1">{d.label}</p>
                                        <p className="text-zinc-200 text-sm font-medium flex items-center gap-1">{d.icon} {d.val}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-dashed border-white/10" />

                    <div className="p-5 flex items-center justify-between flex-wrap gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-16 h-16 bg-black/30 border border-white/10 rounded-xl grid grid-cols-3 gap-[2px] p-2">
                                {[1, 0, 1, 0, 1, 0, 1, 0, 1].map((v, i) => (
                                    <div key={i} className={`rounded-sm ${v ? "bg-violet-400" : "bg-white/10"}`} />
                                ))}
                            </div>
                            <div>
                                <p className="text-zinc-500 text-xs">Booking ID</p>
                                <p className="text-zinc-300 text-xs font-mono">
                                    #DSTRQ-{String(events._id).toUpperCase().slice(-8)}-2025
                                </p>
                            </div>
                        </div>
                        <span className="bg-gradient-to-r from-violet-500/20 to-cyan-500/20 border border-violet-400/30 text-violet-300 text-xs font-bold px-4 py-2 rounded-full">
                            ✓ Confirmed
                        </span>
                    </div>
                </motion.div>

                {/* Payment Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.35 }}
                    className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-2xl p-6 mb-5"
                >
                    <h3 className="font-black text-white mb-5 text-lg">Payment Summary</h3>
                    {[
                        { label: `Ticket Price (×${seats})`, val: `₹${subtotal.toLocaleString('en-IN')}` },
                        ...(discount > 0 ? [{
                            label: `Coupon — ${activeCoupon?.couponCode || "APPLIED"}`,
                            val: `− ₹${discount.toLocaleString('en-IN')}`,
                            green: true
                        }] : []),
                        { label: "Convenience Fee", val: "₹0" },
                    ].map((row) => (
                        <div key={row.label} className="flex justify-between py-2.5 border-b border-white/10 text-sm">
                            <span className="text-zinc-400">{row.label}</span>
                            <span className={row.green ? "text-cyan-400 font-semibold" : "text-zinc-200 font-medium"}>{row.val}</span>
                        </div>
                    ))}
                    <div className="flex justify-between pt-4">
                        <span className="text-white font-bold text-base">Total Paid</span>
                        <span className="text-2xl font-black bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            ₹{total.toLocaleString('en-IN')}
                        </span>
                    </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="flex gap-3 flex-wrap"
                >
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex-1 min-w-[140px] bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 text-white font-bold rounded-full px-8 py-3 flex items-center justify-center gap-2 shadow-2xl shadow-violet-500/25"
                    >
                        <Download size={16} /> Download Ticket
                    </motion.button>

                    <Link to="/my-tickets" className="flex-1 min-w-[140px]">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="w-full border border-white/10 bg-white/5 text-white rounded-full px-8 py-3 hover:border-cyan-400/50 hover:text-cyan-400 transition-all duration-300 backdrop-blur-xl"
                        >
                            My Tickets
                        </motion.button>
                    </Link>

                    <Link to="/events" className="flex-1 min-w-[140px]">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.97 }}
                            className="w-full border border-white/10 bg-white/5 text-white rounded-full px-8 py-3 hover:border-violet-400/50 hover:text-violet-400 transition-all duration-300 backdrop-blur-xl"
                        >
                            Explore More
                        </motion.button>
                    </Link>
                </motion.div>

                {/* Secure Badge */}
                <div className="flex items-center justify-center gap-2 mt-6 text-zinc-600 text-xs">
                    <Shield size={12} /> Secured by Nexora · Booking saved to your account
                </div>

            </div>
        </div>
    );
}