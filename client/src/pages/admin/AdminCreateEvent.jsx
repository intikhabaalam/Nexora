import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { adminCreateEvent } from "../../features/admin/adminSlice";
import LoadingScreen from "../../components/LoadingScreen";

const CreateEvent = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    eventDate: "",
    eventLocation: "",
    eventArtistName: "",
    totalSeats: "",
    duration: "",
    ticketPrice: "",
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

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "eventImage") {
      setFormData((prev) => ({
        ...prev,
        eventImage: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.isAdmin) return;

    const formDataToSend = new FormData();
    formDataToSend.append("title", title);
    formDataToSend.append("description", description);
    formDataToSend.append("eventDate", eventDate);
    formDataToSend.append("eventLocation", eventLocation);
    formDataToSend.append("eventArtistName", eventArtistName);
    formDataToSend.append("totalSeats", totalSeats);
    formDataToSend.append("duration", duration);
    formDataToSend.append("ticketPrice", ticketPrice);

    if (eventImage) {
      formDataToSend.append("eventImage", eventImage);
    }

    try {
      setLoading(true);

      await dispatch(adminCreateEvent(formDataToSend)).unwrap();

      setFormData({
        title: "",
        description: "",
        eventDate: "",
        eventLocation: "",
        eventArtistName: "",
        totalSeats: "",
        duration: "",
        ticketPrice: "",
        eventImage: null,
      });

      navigate("/admin/events");
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <LoadingScreen />}

      <div className="min-h-screen bg-[#050816] font-['DM_Sans']"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(34,211,238,0.12), transparent)",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 py-10">

          {/* Card */}
          <div className="rounded-3xl border border-cyan-400/20 bg-[#0F172A]/95 backdrop-blur-xl shadow-[0_0_35px_rgba(34,211,238,0.06)] p-6 sm:p-8">

            <h1 className="text-3xl font-bold text-white text-center mb-6">
              Create Event
            </h1>

            <form
              onSubmit={handleSubmit}
              className="grid gap-4"
            >

              <input
                name="title"
                value={title}
                onChange={handleChange}
                placeholder="Event Title"
                className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white outline-none focus:border-cyan-400"
              />

              <textarea
                name="description"
                value={description}
                onChange={handleChange}
                placeholder="Event Description"
                rows={3}
                className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white outline-none focus:border-cyan-400 resize-none"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <input
                  type="date"
                  name="eventDate"
                  value={eventDate}
                  onChange={handleChange}
                  className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white"
                />

                <input
                  name="eventLocation"
                  value={eventLocation}
                  onChange={handleChange}
                  placeholder="Location"
                  className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white"
                />

              </div>

              <input
                name="eventArtistName"
                value={eventArtistName}
                onChange={handleChange}
                placeholder="Artist Name"
                className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white"
              />

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">

                <input
                  type="number"
                  name="totalSeats"
                  value={totalSeats}
                  onChange={handleChange}
                  placeholder="Seats"
                  className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white"
                />

                <input
                  name="duration"
                  value={duration}
                  onChange={handleChange}
                  placeholder="Duration"
                  className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white"
                />

                <input
                  type="number"
                  name="ticketPrice"
                  value={ticketPrice}
                  onChange={handleChange}
                  placeholder="Price"
                  className="w-full p-3 rounded-xl bg-[#050816] border border-cyan-400/20 text-white"
                />

              </div>

              {/* Upload */}
              <div className="border border-dashed border-cyan-400/20 rounded-xl p-4 text-center hover:border-cyan-400 transition">

                <input
                  type="file"
                  name="eventImage"
                  id="fileUpload"
                  onChange={handleChange}
                  className="hidden"
                  accept="image/*"
                />

                <label
                  htmlFor="fileUpload"
                  className="cursor-pointer text-sm text-zinc-400 hover:text-cyan-300"
                >
                  Click to upload event image
                </label>

                {eventImage?.name && (
                  <p className="text-xs text-cyan-300 mt-2">
                    {eventImage.name}
                  </p>
                )}

              </div>

              {/* Buttons */}
              <div className="flex gap-3 mt-2">

                <button
                  type="button"
                  onClick={() => navigate("/admin/events")}
                  className="w-1/2 py-3 rounded-full border border-cyan-400/20 text-cyan-300 hover:border-cyan-400 transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-1/2 py-3 rounded-full bg-cyan-400 text-black font-bold hover:bg-cyan-300 transition disabled:opacity-50"
                >
                  {loading ? "Creating..." : "Create Event"}
                </button>

              </div>

            </form>

          </div>
        </div>
      </div>
    </>
  );
};

export default CreateEvent;