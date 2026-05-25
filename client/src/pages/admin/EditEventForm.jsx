import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { resetEdit, updateEventAdmin } from "../../features/admin/adminSlice";

const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  if (imagePath.startsWith("blob:")) return imagePath;
  if (imagePath.startsWith("http")) return imagePath;
  if (imagePath.startsWith("/uploads")) return imagePath;
  if (imagePath.startsWith("uploads")) return `/${imagePath}`;
  return `/uploads/${imagePath}`;
};

export default function EditEventForm({ onCancel }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { edit, adminLoading: loading } = useSelector((s) => s.admin);
  const prefill = edit?.event || {};

  const [preview, setPreview] = useState(
    prefill.eventImage ? getImageUrl(prefill.eventImage) : null
  );

  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef();

  const [formData, setFormData] = useState({
    title: prefill.title || "",
    description: prefill.description || "",
    eventDate: prefill.eventDate?.slice(0, 10) || "",
    eventLocation: prefill.eventLocation || "",
    eventArtistName: prefill.eventArtistName || "",
    totalSeats: prefill.totalSeats || "",
    duration: prefill.duration || "",
    ticketPrice: prefill.ticketPrice || "",
    eventImage: null,
  });

  const {
    title,
    description,
    eventDate,
    eventLocation,
    eventArtistName,
    totalSeats,
    duration,
    ticketPrice,
    eventImage,
  } = formData;

  useEffect(() => {
    if (preview?.startsWith("blob:")) {
      return () => URL.revokeObjectURL(preview);
    }
  }, [preview]);

  useEffect(() => {
    if (edit?.event) {
      setFormData({
        title: edit.event.title || "",
        description: edit.event.description || "",
        eventDate: edit.event.eventDate?.slice(0, 10) || "",
        eventLocation: edit.event.eventLocation || "",
        eventArtistName: edit.event.eventArtistName || "",
        totalSeats: edit.event.totalSeats || "",
        duration: edit.event.duration || "",
        ticketPrice: edit.event.ticketPrice || "",
        eventImage: null,
      });

      setPreview(getImageUrl(edit.event.eventImage));
    }
  }, [edit?.event]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files?.[0]) {
      setFormData((p) => ({ ...p, eventImage: files[0] }));
      setPreview(URL.createObjectURL(files[0]));
    } else {
      setFormData((p) => ({ ...p, [name]: value }));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (file?.type.startsWith("image/")) {
      setFormData((p) => ({ ...p, eventImage: file }));
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!edit?.event?._id) return;

    const data = new FormData();
    data.append("title", title);
    data.append("description", description);
    data.append("eventDate", eventDate);
    data.append("eventLocation", eventLocation);
    data.append("eventArtistName", eventArtistName);
    data.append("totalSeats", totalSeats);
    data.append("duration", duration);
    data.append("ticketPrice", ticketPrice);

    if (eventImage instanceof File) {
      data.append("eventImage", eventImage);
    }

    await dispatch(
      updateEventAdmin({ id: edit.event._id, formData: data })
    );

    dispatch(resetEdit());
    onCancel?.();
  };

  const inputClass =
    "w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white outline-none focus:border-cyan-400 transition";

  return (
    <div className="min-h-screen bg-[#050816] flex items-center justify-center p-4"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,211,238,0.12), transparent)",
      }}
    >
      <div className="w-full max-w-lg">

        {/* Card */}
        <div className="bg-[#0F172A]/95 border border-cyan-400/20 rounded-3xl p-6 backdrop-blur-xl shadow-[0_0_35px_rgba(34,211,238,0.06)]">

          <h1 className="text-2xl font-bold text-white text-center mb-6">
            Edit Event
          </h1>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="title"
              value={title}
              onChange={handleChange}
              placeholder="Event Title"
              className={inputClass}
            />

            <textarea
              name="description"
              value={description}
              onChange={handleChange}
              placeholder="Event Description"
              rows={3}
              className={`${inputClass} resize-none`}
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                name="eventDate"
                value={eventDate}
                onChange={handleChange}
                className={inputClass}
              />

              <input
                name="eventLocation"
                value={eventLocation}
                onChange={handleChange}
                placeholder="Location"
                className={inputClass}
              />
            </div>

            <input
              name="eventArtistName"
              value={eventArtistName}
              onChange={handleChange}
              placeholder="Artist Name"
              className={inputClass}
            />

            <div className="grid grid-cols-3 gap-3">
              <input
                type="number"
                name="totalSeats"
                value={totalSeats}
                onChange={handleChange}
                placeholder="Seats"
                className={inputClass}
              />

              <input
                name="duration"
                value={duration}
                onChange={handleChange}
                placeholder="Duration"
                className={inputClass}
              />

              <input
                type="number"
                name="ticketPrice"
                value={ticketPrice}
                onChange={handleChange}
                placeholder="Price"
                className={inputClass}
              />
            </div>

            {/* Upload */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
              className={`border border-dashed rounded-xl p-4 text-center cursor-pointer transition ${
                dragOver
                  ? "border-cyan-400 bg-cyan-400/5"
                  : "border-cyan-400/20"
              }`}
            >
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
              />

              {preview ? (
                <img
                  src={preview}
                  alt="preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
              ) : (
                <p className="text-zinc-400 text-sm">
                  Drop or click to upload image
                </p>
              )}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">

              <button
                type="button"
                onClick={() => {
                  dispatch(resetEdit());
                  onCancel?.();
                }}
                className="w-1/2 py-3 rounded-full border border-cyan-400/20 text-cyan-300"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="w-1/2 py-3 rounded-full bg-cyan-400 text-black font-bold hover:bg-cyan-300 transition"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>

            </div>

          </form>

        </div>
      </div>
    </div>
  );
}