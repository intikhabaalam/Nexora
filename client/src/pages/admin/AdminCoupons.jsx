import { motion } from 'framer-motion'
import { Plus, Edit3, Check, Users } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import {
  couponCreate,
  getAllCoupons,
  updateCouponAdmin,
  getAllUsers,
  assignCouponAdmin
} from '../../features/admin/adminSlice'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import LoadingScreen from '../../components/LoadingScreen'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } }
}

export default function AdminCoupons() {
  const dispatch = useDispatch()

  const {
    coupons = [],
    users = [],
    adminLoading,
    adminErrorMessage,
    adminError
  } = useSelector(state => state.admin)

  const [showModal, setShowModal] = useState(false)
  const [editCoupon, setEditCoupon] = useState(null)
  
  const [showAssignModal, setShowAssignModal] = useState(false)
  const [assignCoupon, setAssignCoupon] = useState(null)
  const [selectedUsers, setSelectedUsers] = useState([])
  const [assignToAll, setAssignToAll] = useState(false)
  const [searchUser, setSearchUser] = useState('')

  const [formData, setFormData] = useState({
    couponCode: '',
    couponDiscount: ''
  })

  const [editForm, setEditForm] = useState({
    couponCode: '',
    couponDiscount: ''
  })

  useEffect(() => {
    dispatch(getAllCoupons())
    dispatch(getAllUsers())
  }, [dispatch])

  useEffect(() => {
    if (adminError && adminErrorMessage) {
      toast.error(adminErrorMessage, { theme: 'dark' })
    }
  }, [adminError, adminErrorMessage])

  const handleChange = e =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleEditChange = e =>
    setEditForm({ ...editForm, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      await dispatch(couponCreate(formData)).unwrap()
      toast.success('Coupon Created 🎉', { theme: 'dark' })
      setFormData({ couponCode: '', couponDiscount: '' })
      setShowModal(false)
      dispatch(getAllCoupons())
    } catch {
      toast.error('Create failed', { theme: 'dark' })
    }
  }

  const handleEditSave = async () => {
    try {
      await dispatch(
        updateCouponAdmin({
          id: editCoupon._id,
          couponData: editForm
        })
      ).unwrap()

      toast.success('Updated ✅', { theme: 'dark' })
      setEditCoupon(null)
    } catch {
      toast.error('Update failed', { theme: 'dark' })
    }
  }

  const handleToggle = async coupon => {
    try {
      await dispatch(
        updateCouponAdmin({
          id: coupon._id,
          couponData: { isActive: !coupon.isActive }
        })
      ).unwrap()

      toast.success('Updated', { theme: 'dark' })
    } catch {
      toast.error('Toggle failed', { theme: 'dark' })
    }
  }

  const handleAssignSave = async () => {
    try {
      await dispatch(
        assignCouponAdmin({
          id: assignCoupon._id,
          assignData: { userIds: selectedUsers, assignToAll }
        })
      ).unwrap()
      toast.success('Assigned successfully 🎉', { theme: 'dark' })
      setAssignCoupon(null)
      setShowAssignModal(false)
      setSelectedUsers([])
      setAssignToAll(false)
    } catch {
      toast.error('Assignment failed', { theme: 'dark' })
    }
  }

  const filteredUsers = users.filter(u => 
      u.name?.toLowerCase().includes(searchUser.toLowerCase()) || 
      u.email?.toLowerCase().includes(searchUser.toLowerCase())
  )

  if (adminLoading) return <LoadingScreen />

  return (
    <div
      className="min-h-screen bg-[#050816] text-white p-6"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,211,238,0.12), transparent)"
      }}
    >

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-3xl font-bold">Coupons</h1>
          <p className="text-zinc-500 text-sm">
            {coupons.length} coupons
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 px-5 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-cyan-400/20 transition"
        >
          <Plus size={16} /> Create
        </button>
      </motion.div>

      {/* TABLE */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="visible"
        className="rounded-3xl border border-cyan-400/20 bg-[#0F172A]/95 backdrop-blur-xl overflow-hidden shadow-[0_0_35px_rgba(34,211,238,0.06)]"
      >
        <table className="w-full text-sm">

          <thead>
            <tr className="text-zinc-500 border-b border-cyan-400/10">
              <th className="p-4 text-left">Code</th>
              <th>Discount</th>
              <th>Active</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {coupons.map(coupon => (
              <tr
                key={coupon._id}
                className="border-b border-cyan-400/10 hover:bg-cyan-400/5 transition"
              >

                <td className="p-4">
                  <span className="text-cyan-300 font-mono font-bold">
                    {coupon.couponCode}
                  </span>
                </td>

                <td className="text-white font-bold">
                  {coupon.couponDiscount}%
                </td>

                <td>
                  <button
                    onClick={() => handleToggle(coupon)}
                    className={`w-10 h-5 rounded-full transition ${
                      coupon.isActive
                        ? 'bg-cyan-400'
                        : 'bg-zinc-600'
                    }`}
                  />
                </td>

                <td className="flex items-center gap-3 py-4">
                  <button
                    onClick={() => {
                      setAssignCoupon(coupon)
                      setShowAssignModal(true)
                      setSelectedUsers(coupon.assignedUsers?.map(au => au.user) || [])
                      setAssignToAll(coupon.isAssignedToAll || false)
                    }}
                    className="text-cyan-300 hover:text-cyan-200"
                    title="Assign Coupon"
                  >
                    <Users size={16} />
                  </button>
                  <button
                    onClick={() => {
                      setEditCoupon(coupon)
                      setEditForm({
                        couponCode: coupon.couponCode,
                        couponDiscount: coupon.couponDiscount
                      })
                    }}
                    className="text-cyan-300 hover:text-cyan-200"
                    title="Edit Coupon"
                  >
                    <Edit3 size={16} />
                  </button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      </motion.div>

      {/* CREATE MODAL */}
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2 className="text-white mb-4 font-bold">Create Coupon</h2>

          <form onSubmit={handleSubmit} className="space-y-3">

            <Input
              name="couponCode"
              value={formData.couponCode}
              onChange={handleChange}
              placeholder="SAVE20"
            />

            <Input
              name="couponDiscount"
              value={formData.couponDiscount}
              onChange={handleChange}
              type="number"
              placeholder="Discount %"
            />

            <button className="w-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 font-bold py-2 rounded hover:bg-cyan-400/20 transition">
              Create
            </button>

          </form>
        </Modal>
      )}

      {/* EDIT MODAL */}
      {editCoupon && (
        <Modal onClose={() => setEditCoupon(null)}>
          <h2 className="text-white mb-4 font-bold">Edit Coupon</h2>

          <div className="space-y-3">

            <Input
              name="couponCode"
              value={editForm.couponCode}
              onChange={handleEditChange}
            />

            <Input
              name="couponDiscount"
              value={editForm.couponDiscount}
              onChange={handleEditChange}
              type="number"
            />

            <button
              onClick={handleEditSave}
              className="w-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 font-bold py-2 rounded flex items-center justify-center gap-2 hover:bg-cyan-400/20 transition"
            >
              <Check size={16} /> Update
            </button>

          </div>
        </Modal>
      )}

      {/* ASSIGN MODAL */}
      {showAssignModal && assignCoupon && (
        <Modal onClose={() => { setShowAssignModal(false); setAssignCoupon(null); }}>
          <h2 className="text-white mb-4 font-bold">Assign {assignCoupon.couponCode}</h2>
          
          <div className="space-y-4">
            <label className="flex items-center space-x-2 text-white">
              <input 
                type="checkbox" 
                checked={assignToAll} 
                onChange={(e) => {
                    setAssignToAll(e.target.checked)
                    if (e.target.checked) setSelectedUsers([])
                }} 
              />
              <span>Assign to all users</span>
            </label>

            {!assignToAll && (
              <>
                <Input 
                  placeholder="Search users..." 
                  value={searchUser} 
                  onChange={(e) => setSearchUser(e.target.value)} 
                />
                
                <div className="max-h-60 overflow-y-auto space-y-2 border border-cyan-400/20 rounded p-2">
                  {filteredUsers.map(u => (
                    <label key={u._id} className="flex items-center space-x-2 text-sm text-zinc-300 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedUsers.includes(u._id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedUsers([...selectedUsers, u._id])
                          } else {
                            setSelectedUsers(selectedUsers.filter(id => id !== u._id))
                          }
                        }}
                      />
                      <span>{u.name} ({u.email}) - {u.role}</span>
                    </label>
                  ))}
                </div>
              </>
            )}

            <button
              onClick={handleAssignSave}
              className="w-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20 font-bold py-2 rounded flex items-center justify-center gap-2 hover:bg-cyan-400/20 transition"
            >
              <Check size={16} /> Save Assignment
            </button>
          </div>
        </Modal>
      )}

    </div>
  )
}

/* MODAL */
const Modal = ({ children, onClose }) => (
  <div
    onClick={onClose}
    className="fixed inset-0 bg-black/70 flex items-center justify-center"
  >
    <div
      onClick={e => e.stopPropagation()}
      className="bg-[#0F172A]/95 border border-cyan-400/20 p-5 rounded-2xl w-96 backdrop-blur-xl"
    >
      {children}
    </div>
  </div>
)

/* INPUT */
const Input = props => (
  <input
    {...props}
    className="w-full p-3 rounded bg-zinc-900 text-white border border-cyan-400/20 outline-none focus:border-cyan-300"
  />
)