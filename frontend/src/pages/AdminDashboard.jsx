import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState("");

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  const adminId = userInfo?.user?._id;

  useEffect(() => {
    fetchAdminOverview();
  }, []);

  const fetchAdminOverview = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/admin/overview?adminId=${adminId}`
      );

      setUsers(data.users);
      setTrips(data.trips);
      setStats(data.stats);
    } catch (error) {
      alert(error.response?.data?.message || "Admin data failed to load");
    }
  };

  const deleteUser = async (id) => {
    if (!confirm("Delete this user and all their trips?")) {
      return;
    }

    try {
      const { data } = await axios.delete(
        `http://localhost:5000/api/admin/users/${id}`,
        {
          data: { adminId }
        }
      );

      alert(data.message);
      fetchAdminOverview();
    } catch (error) {
      alert(error.response?.data?.message || "User delete failed");
    }
  };

  const deleteTrip = async (id) => {
    if (!confirm("Delete this trip?")) {
      return;
    }

    try {
      const { data } = await axios.delete(
        `http://localhost:5000/api/admin/trips/${id}`,
        {
          data: { adminId }
        }
      );

      alert(data.message);
      fetchAdminOverview();
    } catch (error) {
      alert(error.response?.data?.message || "Trip delete failed");
    }
  };

  const filteredTrips = trips.filter((trip) => {
    const term = search.toLowerCase();

    return (
      trip.title?.toLowerCase().includes(term) ||
      trip.destination?.toLowerCase().includes(term) ||
      trip.createdBy?.name?.toLowerCase().includes(term) ||
      trip.status?.toLowerCase().includes(term)
    );
  });

  return (
    <>
      <Navbar />

      <div className="app-page">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="badge mb-3">Admin Control Panel</p>
            <h1 className="text-5xl font-bold">Application Management</h1>
            <p className="app-muted mt-2">
              Monitor users, trips, budgets, and platform activity.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="app-panel p-5">
            <p className="app-muted">Users</p>
            <h2 className="text-3xl font-bold">{stats?.totalUsers || 0}</h2>
          </div>
          <div className="app-panel p-5">
            <p className="app-muted">Trips</p>
            <h2 className="text-3xl font-bold">{stats?.totalTrips || 0}</h2>
          </div>
          <div className="app-panel p-5">
            <p className="app-muted">Budget</p>
            <h2 className="text-3xl font-bold">Rs. {stats?.totalBudget || 0}</h2>
          </div>
          <div className="app-panel p-5">
            <p className="app-muted">Planned</p>
            <h2 className="text-3xl font-bold">{stats?.plannedTrips || 0}</h2>
          </div>
          <div className="app-panel p-5">
            <p className="app-muted">Ongoing</p>
            <h2 className="text-3xl font-bold">{stats?.ongoingTrips || 0}</h2>
          </div>
          <div className="app-panel p-5">
            <p className="app-muted">Completed</p>
            <h2 className="text-3xl font-bold">{stats?.completedTrips || 0}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          <div className="app-panel p-6 xl:col-span-2">
            <h2 className="text-3xl font-semibold mb-5">
              Registered Users
            </h2>

            <div className="space-y-4">
              {users.map((user) => (
                <div
                  key={user._id}
                  className="app-soft p-4 rounded flex items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-bold">{user.name}</h3>
                    <p className="app-muted text-sm">{user.email}</p>
                    {user.isAdmin && <p className="badge mt-2">Admin</p>}
                  </div>

                  <button
                    onClick={() => deleteUser(user._id)}
                    disabled={user._id === adminId}
                    className="danger-button disabled:opacity-40"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="app-panel p-6 xl:col-span-3">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
              <h2 className="text-3xl font-semibold">Trip Monitor</h2>
              <input
                type="text"
                placeholder="Search trips, owners, status"
                value={search}
                className="app-input md:max-w-xs"
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="space-y-4">
              {filteredTrips.map((trip) => (
                <div key={trip._id} className="app-soft p-4 rounded">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-bold">{trip.title}</h3>
                        <span className="badge">{trip.status || "Planned"}</span>
                      </div>
                      <p className="app-muted mt-2">
                        {trip.destination} | Rs. {trip.budget} |{" "}
                        {trip.startDate?.slice(0, 10)} to{" "}
                        {trip.endDate?.slice(0, 10)}
                      </p>
                      <p className="app-muted mt-1">
                        Owner: {trip.createdBy?.name || "Unknown"} (
                        {trip.createdBy?.email || "No email"})
                      </p>
                      <p className="app-muted mt-1">
                        Members: {trip.members?.join(", ") || "No members"}
                      </p>
                    </div>

                    <button
                      onClick={() => deleteTrip(trip._id)}
                      className="danger-button"
                    >
                      Delete Trip
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredTrips.length === 0 && (
              <p className="app-muted">No trips found.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
