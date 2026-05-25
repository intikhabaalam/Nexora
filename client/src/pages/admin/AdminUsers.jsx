import { motion } from "framer-motion";
import { Edit3, X, Check } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import LoadingScreen from "../../components/LoadingScreen";
import {
  getAllUsers,
  updateUserAdmin,
} from "../../features/admin/adminSlice";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export default function AdminUsers() {
  const { users = [], adminLoading, adminErrorMessage, adminError } =
    useSelector((state) => state.admin);

  const dispatch = useDispatch();

  const [editUser, setEditUser] = useState(null);
  const [creditInput, setCreditInput] = useState("");

  useEffect(() => {
    dispatch(getAllUsers());
  }, [dispatch]);

  useEffect(() => {
    if (adminError && adminErrorMessage) {
      toast.error(adminErrorMessage, { theme: "dark" });
    }
  }, [adminError, adminErrorMessage]);

  const handleToggleActive = async (user) => {
    try {
      await dispatch(
        updateUserAdmin({
          id: user._id,
          userData: { isActive: !user.isActive },
        })
      ).unwrap();

      toast.success(
        `User ${!user.isActive ? "activated" : "deactivated"}`,
        { theme: "dark" }
      );
    } catch (err) {
      toast.error(err || "Failed to update user", { theme: "dark" });
    }
  };

  const handleCreditSave = async () => {
    const amount = parseInt(creditInput);

    if (!creditInput || isNaN(amount)) {
      toast.error("Enter valid number", { theme: "dark" });
      return;
    }

    try {
      await dispatch(
        updateUserAdmin({
          id: editUser._id,
          userData: { credits: amount },
        })
      ).unwrap();

      toast.success(`Credits updated`, { theme: "dark" });

      setEditUser(null);
      setCreditInput("");
    } catch (err) {
      toast.error(err || "Failed", { theme: "dark" });
    }
  };

  if (adminLoading) return <LoadingScreen />;

  return (
    <div className="min-h-screen bg-[#050816] text-white p-6"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,211,238,0.12), transparent)",
      }}
    >

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Users</h1>
        <p className="text-zinc-500 text-sm mt-1">
          {users.length} registered users
        </p>
      </div>

      {/* Table */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="rounded-3xl border border-cyan-400/20 bg-[#0F172A]/95 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(34,211,238,0.06)]"
      >
        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead>
              <tr className="text-zinc-500 border-b border-cyan-400/10">
                <th className="p-4 text-left">User</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Credits</th>
                <th>Active</th>
                <th>Role</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => {
                const initials =
                  user?.name
                    ?.split(" ")
                    .map((n) => n[0])
                    .join("") || "?";

                return (
                  <tr
                    key={user._id}
                    className="border-b border-cyan-400/10 hover:bg-cyan-400/5 transition"
                  >

                    {/* USER */}
                    <td className="p-4 flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 flex items-center justify-center font-bold">
                        {initials}
                      </div>
                      <span>{user.name}</span>
                    </td>

                    <td className="text-zinc-400">{user.email}</td>
                    <td className="text-zinc-400">{user.phone}</td>

                    <td className="text-cyan-300 font-medium">
                      ₹{user?.credits?.toLocaleString("en-IN") || 0}
                    </td>

                    {/* ACTIVE TOGGLE */}
                    <td>
                      <div
                        onClick={() => handleToggleActive(user)}
                        className={`w-10 h-5 rounded-full cursor-pointer transition relative ${
                          user.isActive
                            ? "bg-cyan-400"
                            : "bg-zinc-700"
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 h-4 w-4 bg-white rounded-full transition ${
                            user.isActive
                              ? "translate-x-5"
                              : "translate-x-0.5"
                          }`}
                        />
                      </div>
                    </td>

                    {/* ROLE */}
                    <td>
                      {user.isAdmin ? (
                        <span className="px-3 py-1 text-xs rounded-full bg-violet-500/10 text-violet-400">
                          Admin
                        </span>
                      ) : (
                        <span className="px-3 py-1 text-xs rounded-full bg-cyan-400/10 text-cyan-300">
                          User
                        </span>
                      )}
                    </td>

                    {/* ACTION */}
                    <td>
                      <button
                        onClick={() => {
                          setEditUser(user);
                          setCreditInput("");
                        }}
                        className="p-2 rounded-lg hover:bg-cyan-400/10 text-zinc-400 hover:text-cyan-300"
                      >
                        <Edit3 size={16} />
                      </button>
                    </td>

                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>
      </motion.div>

      {/* MODAL */}
      {editUser && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center p-4 z-50">

          <div className="w-full max-w-sm bg-[#0F172A] border border-cyan-400/20 rounded-2xl p-6">

            <div className="flex justify-between mb-4">
              <h2 className="text-lg font-bold">
                Edit Credits
              </h2>

              <button onClick={() => setEditUser(null)}>
                <X size={18} />
              </button>
            </div>

            <p className="text-sm text-zinc-400 mb-2">
              Current:{" "}
              <span className="text-cyan-300 font-bold">
                ₹{editUser.credits?.toLocaleString("en-IN") || 0}
              </span>
            </p>

            <input
              type="number"
              value={creditInput}
              onChange={(e) => setCreditInput(e.target.value)}
              placeholder="Enter amount"
              className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white outline-none mb-4"
            />

            <div className="flex gap-3">

              <button
                onClick={() => setEditUser(null)}
                className="w-1/2 py-2 rounded-full border border-cyan-400/20 text-cyan-300"
              >
                Cancel
              </button>

              <button
                onClick={handleCreditSave}
                className="w-1/2 py-2 rounded-full bg-cyan-400 text-black font-bold flex items-center justify-center gap-1"
              >
                <Check size={16} /> Save
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}