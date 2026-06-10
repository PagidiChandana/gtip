import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    fetchTrips();
  }, []);

  const fetchTrips = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem("userInfo"));

      if (!userInfo?.user?._id) {
        return;
      }

      const { data } = await axios.get(
        `http://localhost:5000/api/trips/${userInfo.user._id}`
      );

      setTrips(data);
    } catch (error) {
      console.log(error);
    }
  };

  const today = new Date();
  const upcomingTrips = trips.filter(
    (trip) => new Date(trip.startDate) >= today
  );
  const totalBudget = trips.reduce(
    (sum, trip) => sum + Number(trip.budget || 0),
    0
  );
  const ongoingTrips = trips.filter(
    (trip) => trip.status === "Ongoing"
  ).length;

  return (
    <>
      <Navbar />

      <div className="app-page">
        <h1 className="text-5xl font-bold mb-8">
          Group Travel Planner
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="app-panel p-6">
            <p className="app-muted">Upcoming Trips</p>
            <h2 className="text-4xl font-bold mt-2">
              {upcomingTrips.length}
            </h2>
          </div>

          <div className="app-panel p-6">
            <p className="app-muted">Total Budget</p>
            <h2 className="text-4xl font-bold mt-2">
              Rs. {totalBudget}
            </h2>
          </div>

          <div className="app-panel p-6">
            <p className="app-muted">Ongoing Trips</p>
            <h2 className="text-4xl font-bold mt-2">{ongoingTrips}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Link
            to="/create-trip"
            className="bg-blue-500 hover:bg-blue-600 p-10 rounded text-3xl text-center text-white"
          >
            Create Trip
          </Link>

          <Link
            to="/trips"
            className="bg-green-500 hover:bg-green-600 p-10 rounded text-3xl text-center text-white"
          >
            View Trips
          </Link>
        </div>

        <div className="app-panel p-6">
          <h2 className="text-2xl font-semibold mb-4">
            Upcoming Trips
          </h2>

          <div className="space-y-3">
            {upcomingTrips.slice(0, 5).map((trip) => (
              <Link
                key={trip._id}
                to={`/trip/${trip._id}`}
                className="app-soft p-4 rounded flex justify-between gap-4"
              >
                <span>{trip.title}</span>
                <span className="app-muted">
                  {trip.startDate?.slice(0, 10)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
