import { useEffect, useState } from "react";
import axios from "axios";
import {
  useNavigate,
  useParams
} from "react-router-dom";
import Navbar from "../components/Navbar";

const fileToDataUrl = (file) =>
  new Promise((resolve) => {
    if (!file) {
      resolve("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });

function EditTrip() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [budget, setBudget] = useState("");
  const [members, setMembers] = useState("");
  const [status, setStatus] = useState("Planned");
  const [notes, setNotes] = useState("");
  const [destinationImage, setDestinationImage] = useState("");
  const [groupPhoto, setGroupPhoto] = useState("");
  const [notificationEmail, setNotificationEmail] = useState("");

  useEffect(() => {
    fetchTrip();
  }, []);

  const fetchTrip = async () => {
    try {
      const { data: singleTrip } = await axios.get(
        `http://localhost:5000/api/trips/single/${id}`
      );

      setTitle(singleTrip.title);
      setDestination(singleTrip.destination);
      setStartDate(singleTrip.startDate?.slice(0, 10));
      setEndDate(singleTrip.endDate?.slice(0, 10));
      setBudget(singleTrip.budget);
      setMembers(singleTrip.members?.join(", "));
      setStatus(singleTrip.status || "Planned");
      setNotes(singleTrip.notes?.join("\n") || "");
      setDestinationImage(singleTrip.destinationImage || "");
      setGroupPhoto(singleTrip.groupPhoto || "");
      setNotificationEmail(singleTrip.notificationEmail || "");
    } catch (error) {
      console.log(error);
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      const membersArray = members
        .split(",")
        .map((member) => member.trim())
        .filter(Boolean);
      const notesArray = notes
        .split("\n")
        .map((note) => note.trim())
        .filter(Boolean);

      const { data } = await axios.put(
        `http://localhost:5000/api/trips/${id}`,
        {
          title,
          destination,
          startDate,
          endDate,
          budget,
          members: membersArray,
          status,
          notes: notesArray,
          destinationImage,
          groupPhoto,
          notificationEmail,
          userId: userInfo.user._id
        }
      );

      alert(data.message);
      navigate("/trips");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Navbar />

      <div className="app-page flex items-center justify-center">
        <form
          onSubmit={submitHandler}
          className="app-panel p-8 w-full max-w-2xl"
        >
          <h1 className="text-4xl mb-8 text-center font-bold">
            Edit Trip
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              value={title}
              className="app-input"
              onChange={(e) => setTitle(e.target.value)}
            />

            <input
              type="text"
              value={destination}
              className="app-input"
              onChange={(e) => setDestination(e.target.value)}
            />

            <input
              type="date"
              value={startDate}
              className="app-input"
              onChange={(e) => setStartDate(e.target.value)}
            />

            <input
              type="date"
              value={endDate}
              className="app-input"
              onChange={(e) => setEndDate(e.target.value)}
            />

            <input
              type="number"
              value={budget}
              className="app-input"
              onChange={(e) => setBudget(e.target.value)}
            />

            <select
              value={status}
              className="app-input"
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Planned</option>
              <option>Ongoing</option>
              <option>Completed</option>
            </select>
          </div>

          <input
            type="text"
            value={members}
            placeholder="Members"
            className="app-input mt-4"
            onChange={(e) => setMembers(e.target.value)}
          />

          <textarea
            value={notes}
            placeholder="Notes (one note per line)"
            className="app-input mt-4 min-h-28"
            onChange={(e) => setNotes(e.target.value)}
          />

          <input
            type="email"
            placeholder="Notification email"
            value={notificationEmail}
            className="app-input mt-4"
            onChange={(e) => setNotificationEmail(e.target.value)}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <label className="app-input">
              Destination Image
              <input
                type="file"
                accept="image/*"
                className="mt-2"
                onChange={async (e) => {
                  const image = await fileToDataUrl(e.target.files?.[0]);
                  if (image) setDestinationImage(image);
                }}
              />
            </label>

            <label className="app-input">
              Group Photo
              <input
                type="file"
                accept="image/*"
                className="mt-2"
                onChange={async (e) => {
                  const image = await fileToDataUrl(e.target.files?.[0]);
                  if (image) setGroupPhoto(image);
                }}
              />
            </label>
          </div>

          <button className="bg-blue-500 hover:bg-blue-600 text-white w-full p-3 rounded mt-6">
            Update Trip
          </button>
        </form>
      </div>
    </>
  );
}

export default EditTrip;
