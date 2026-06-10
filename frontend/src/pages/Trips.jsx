import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Trips() {
  const [trips, setTrips] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [destinationFilter, setDestinationFilter] = useState("All");
  const [budgetFilter, setBudgetFilter] = useState("All");

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      const { data } = await axios.get(
        `http://localhost:5000/api/trips/${userInfo.user._id}`
      );

      setTrips(data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteHandler = async (id) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));
      const { data } = await axios.delete(
        `http://localhost:5000/api/trips/${id}`,
        {
          data: {
            userId: userInfo.user._id
          }
        }
      );

      alert(data.message);
      fetchTrips();
    } catch (error) {
      console.log(error);
    }
  };

  const destinations = useMemo(
    () => ["All", ...new Set(trips.map((trip) => trip.destination))],
    [trips]
  );

  const filteredTrips = trips.filter((trip) => {
    const term = search.toLowerCase();
    const matchesSearch =
      trip.title?.toLowerCase().includes(term) ||
      trip.destination?.toLowerCase().includes(term);
    const matchesStatus =
      statusFilter === "All" || trip.status === statusFilter;
    const matchesDestination =
      destinationFilter === "All" ||
      trip.destination === destinationFilter;
    const budget = Number(trip.budget || 0);
    const matchesBudget =
      budgetFilter === "All" ||
      (budgetFilter === "Under 10000" && budget < 10000) ||
      (budgetFilter === "10000 to 50000" &&
        budget >= 10000 &&
        budget <= 50000) ||
      (budgetFilter === "Above 50000" && budget > 50000);

    return (
      matchesSearch &&
      matchesStatus &&
      matchesDestination &&
      matchesBudget
    );
  });

  return (
    <>
      <Navbar />

      <div className="app-page">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h1 className="text-4xl font-bold">All Trips</h1>

          <Link
            to="/create-trip"
            className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded text-center"
          >
            Create Trip
          </Link>
        </div>

        <div className="app-panel p-4 grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <input
            type="text"
            placeholder="Search by title or destination"
            value={search}
            className="app-input"
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            className="app-input"
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>Planned</option>
            <option>Ongoing</option>
            <option>Completed</option>
          </select>

          <select
            value={destinationFilter}
            className="app-input"
            onChange={(e) => setDestinationFilter(e.target.value)}
          >
            {destinations.map((destination) => (
              <option key={destination}>{destination}</option>
            ))}
          </select>

          <select
            value={budgetFilter}
            className="app-input"
            onChange={(e) => setBudgetFilter(e.target.value)}
          >
            <option>All</option>
            <option>Under 10000</option>
            <option>10000 to 50000</option>
            <option>Above 50000</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredTrips.map((trip) => (
            <div key={trip._id} className="app-panel p-5">
              {trip.destinationImage && (
                <img
                  src={trip.destinationImage}
                  alt={trip.destination}
                  className="trip-image mb-4"
                />
              )}

              <div className="flex items-start justify-between gap-3">
                <h2 className="text-2xl mb-3 font-semibold">
                  {trip.title}
                </h2>
                <span className="bg-blue-500 text-white text-sm px-3 py-1 rounded">
                  {trip.status || "Planned"}
                </span>
              </div>

              <p className="app-muted mb-2">
                Destination: {trip.destination}
              </p>
              <p className="app-muted mb-2">Budget: Rs. {trip.budget}</p>
              <p className="app-muted mb-2">
                Members: {trip.members?.join(", ") || "No members"}
              </p>
              <p className="app-muted mb-5">
                Start: {trip.startDate?.slice(0, 10)}
              </p>

              <div className="flex gap-3 flex-wrap">
                <Link
                  to={`/trip/${trip._id}`}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
                >
                  View
                </Link>

                <Link
                  to={`/edit-trip/${trip._id}`}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
                >
                  Edit
                </Link>

                <button
                  onClick={() => deleteHandler(trip._id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredTrips.length === 0 && (
          <p className="app-muted mt-8">No trips match your filters.</p>
        )}
      </div>
    </>
  );
}

export default Trips;
