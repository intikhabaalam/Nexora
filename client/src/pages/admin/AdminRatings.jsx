import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { toast } from "react-toastify";
import LoadingScreen from "../../components/LoadingScreen";
import { getAllRatings } from "../../features/admin/adminSlice";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function AdminRatings() {
  const {
    ratings = [],
    adminLoading,
    adminErrorMessage,
    adminError,
  } = useSelector((state) => state.admin);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllRatings());
  }, [dispatch]);

  useEffect(() => {
    if (adminError && adminErrorMessage) {
      toast.error(adminErrorMessage, { theme: "dark" });
    }
  }, [adminError, adminErrorMessage]);

  if (adminLoading) return <LoadingScreen />;

  // ✅ FIXED AVG RATING
  const avgRating = ratings.length
    ? (
        ratings.reduce((sum, r) => sum + (r.rating || 0), 0) /
        ratings.length
      ).toFixed(1)
    : 0;

  return (
    <div
      className="min-h-screen bg-[#050816] text-white p-6"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,211,238,0.12), transparent)",
      }}
    >

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Ratings & Reviews
        </h1>
        <p className="text-zinc-500 text-sm mt-1">
          {ratings.length} reviews
        </p>
      </div>

      {/* AVG CARD */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="flex items-center gap-6 mb-8 rounded-3xl border border-cyan-400/20 bg-[#0F172A]/95 backdrop-blur-xl p-6 shadow-[0_0_35px_rgba(34,211,238,0.06)]"
      >
        <div className="w-20 h-20 flex items-center justify-center rounded-2xl bg-cyan-400/10 border border-cyan-400/20">
          <Star className="w-10 h-10 text-cyan-300 fill-cyan-300" />
        </div>

        <div>
          <p className="text-4xl font-bold">
            {avgRating}
          </p>

          {/* FIXED STAR RENDER */}
          <div className="flex gap-1 mt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.round(avgRating)
                    ? "text-cyan-300 fill-cyan-300"
                    : "text-zinc-600"
                }`}
              />
            ))}
          </div>

          <p className="text-sm text-zinc-500 mt-1">
            Average rating from {ratings.length} reviews
          </p>
        </div>
      </motion.div>

      {/* TABLE */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="rounded-3xl border border-cyan-400/20 bg-[#0F172A]/95 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(34,211,238,0.06)]"
      >
        <div className="overflow-x-auto">

          <table className="w-full text-sm text-left">

            <thead>
              <tr className="text-zinc-500 border-b border-cyan-400/10">
                <th className="p-4">User</th>
                <th>Event</th>
                <th>Review</th>
                <th>Rating</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {ratings.map((rating) => {
                const initials =
                  rating?.user?.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("") || "?";

                return (
                  <tr
                    key={rating._id}
                    className="border-b border-cyan-400/10 hover:bg-cyan-400/5 transition"
                  >

                    {/* USER */}
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 flex items-center justify-center text-xs font-bold">
                        {initials}
                      </div>
                      <span>{rating?.user?.name}</span>
                    </td>

                    {/* EVENT */}
                    <td className="text-zinc-300">
                      {rating?.event?.title}
                    </td>

                    {/* REVIEW */}
                    <td className="text-zinc-400 max-w-xs">
                      {rating?.text}
                    </td>

                    {/* STARS */}
                    <td>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < rating.rating
                                ? "text-cyan-300 fill-cyan-300"
                                : "text-zinc-600"
                            }`}
                          />
                        ))}
                      </div>
                    </td>

                    {/* DATE */}
                    <td className="text-zinc-400">
                      {new Date(
                        rating.createdAt
                      ).toLocaleDateString("en-IN")}
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>
      </motion.div>

    </div>
  );
}