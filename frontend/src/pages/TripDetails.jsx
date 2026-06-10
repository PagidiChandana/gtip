import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

function TripDetails() {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);

  const [day, setDay] = useState("");
  const [activity, setActivity] = useState("");
  const [itineraries, setItineraries] = useState([]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetchTripDetails();
    fetchItinerary();
    fetchExpenses();
  }, []);

  const fetchTripDetails = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/trips/single/${id}`
      );

      setTrip(data);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchItinerary = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/itinerary/${id}`
      );

      setItineraries(data);
    } catch (error) {
      console.log(error);
    }
  };

  const submitItinerary = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/itinerary/add",
        {
          trip: id,
          day,
          activity
        }
      );

      alert(data.message);
      setDay("");
      setActivity("");
      fetchItinerary();
    } catch (error) {
      console.log(error);
    }
  };

  const fetchExpenses = async () => {
    try {
      const { data } = await axios.get(
        `http://localhost:5000/api/expenses/${id}`
      );

      setExpenses(data);
    } catch (error) {
      console.log(error);
    }
  };

  const submitExpense = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(
        "http://localhost:5000/api/expenses/add",
        {
          trip: id,
          title,
          amount,
          paidBy
        }
      );

      alert(data.message);
      setTitle("");
      setAmount("");
      setPaidBy("");
      fetchExpenses();
    } catch (error) {
      console.log(error);
    }
  };

  const totalExpense = expenses.reduce(
    (acc, item) => acc + Number(item.amount || 0),
    0
  );
  const memberCount = trip?.members?.length || 0;
  const perPerson = memberCount > 0
    ? Math.round(totalExpense / memberCount)
    : 0;

  const exportPdf = () => {
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow popups to export the PDF.");
      return;
    }

    const itineraryRows = itineraries
      .map((item) => `<li>Day ${item.day}: ${item.activity}</li>`)
      .join("");
    const expenseRows = expenses
      .map(
        (expense) =>
          `<li>${expense.title}: Rs. ${expense.amount} paid by ${expense.paidBy}</li>`
      )
      .join("");
    const noteRows = trip?.notes
      ?.map((note) => `<li>${note}</li>`)
      .join("") || "";

    printWindow.document.write(`
      <html>
        <head>
          <title>${trip?.title || "Trip"} Itinerary</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 32px; color: #111827; }
            h1 { margin-bottom: 4px; }
            h2 { margin-top: 28px; }
            .muted { color: #4b5563; }
            img { max-width: 100%; border-radius: 8px; margin: 16px 0; }
          </style>
        </head>
        <body>
          <h1>${trip?.title || ""}</h1>
          <p class="muted">${trip?.destination || ""} | ${trip?.status || "Planned"}</p>
          ${trip?.destinationImage ? `<img src="${trip.destinationImage}" />` : ""}
          <p><strong>Dates:</strong> ${trip?.startDate?.slice(0, 10)} to ${trip?.endDate?.slice(0, 10)}</p>
          <p><strong>Budget:</strong> Rs. ${trip?.budget || 0}</p>
          <p><strong>Members:</strong> ${trip?.members?.join(", ") || "No members"}</p>
          <h2>Itinerary</h2>
          <ul>${itineraryRows || "<li>No itinerary added.</li>"}</ul>
          <h2>Notes</h2>
          <ul>${noteRows || "<li>No notes added.</li>"}</ul>
          <h2>Expenses</h2>
          <ul>${expenseRows || "<li>No expenses added.</li>"}</ul>
          <p><strong>Total:</strong> Rs. ${totalExpense}</p>
          <p><strong>Split:</strong> Rs. ${perPerson} per person</p>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <>
      <Navbar />

      <div className="app-page">
        <div className="app-panel p-8 mb-8">
          <div className="flex flex-col md:flex-row md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">{trip?.title}</h1>
              <p className="app-muted">{trip?.destination}</p>
            </div>

            <div className="flex gap-3 items-start">
              <span className="bg-blue-500 text-white px-4 py-2 rounded">
                {trip?.status || "Planned"}
              </span>
              <button
                onClick={exportPdf}
                className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded"
              >
                Export PDF
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {trip?.destinationImage && (
              <img
                src={trip.destinationImage}
                alt={trip.destination}
                className="trip-image"
              />
            )}

            {trip?.groupPhoto && (
              <img
                src={trip.groupPhoto}
                alt="Trip group"
                className="trip-image"
              />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="app-soft p-4 rounded">
              <p className="app-muted">Budget</p>
              <h2 className="text-2xl font-bold">Rs. {trip?.budget}</h2>
            </div>
            <div className="app-soft p-4 rounded">
              <p className="app-muted">Members</p>
              <h2 className="text-2xl font-bold">{memberCount}</h2>
            </div>
            <div className="app-soft p-4 rounded">
              <p className="app-muted">Total Expense</p>
              <h2 className="text-2xl font-bold">Rs. {totalExpense}</h2>
            </div>
            <div className="app-soft p-4 rounded">
              <p className="app-muted">Each Pays</p>
              <h2 className="text-2xl font-bold">Rs. {perPerson}</h2>
            </div>
          </div>

          <p className="app-muted mt-6">
            Dates: {trip?.startDate?.slice(0, 10)} to{" "}
            {trip?.endDate?.slice(0, 10)}
          </p>
          <p className="app-muted mt-2">
            Members: {trip?.members?.join(", ") || "No members"}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="app-panel p-6">
            <h2 className="text-3xl mb-6 font-semibold">Itinerary</h2>

            <form onSubmit={submitItinerary} className="space-y-4">
              <input
                type="number"
                placeholder="Day Number"
                value={day}
                className="app-input"
                onChange={(e) => setDay(e.target.value)}
              />

              <input
                type="text"
                placeholder="Activity"
                value={activity}
                className="app-input"
                onChange={(e) => setActivity(e.target.value)}
              />

              <button className="bg-blue-500 hover:bg-blue-600 text-white w-full p-3 rounded">
                Add Itinerary
              </button>
            </form>

            <div className="mt-8 space-y-4">
              {itineraries.map((item) => (
                <div key={item._id} className="app-soft p-4 rounded">
                  <h3 className="text-xl font-semibold">Day {item.day}</h3>
                  <p className="app-muted">{item.activity}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="app-panel p-6">
            <h2 className="text-3xl mb-6 font-semibold">Trip Expenses</h2>

            <form onSubmit={submitExpense} className="space-y-4">
              <input
                type="text"
                placeholder="Expense Title"
                value={title}
                className="app-input"
                onChange={(e) => setTitle(e.target.value)}
              />

              <input
                type="number"
                placeholder="Amount"
                value={amount}
                className="app-input"
                onChange={(e) => setAmount(e.target.value)}
              />

              <input
                type="text"
                placeholder="Paid By"
                value={paidBy}
                className="app-input"
                onChange={(e) => setPaidBy(e.target.value)}
              />

              <button className="bg-green-500 hover:bg-green-600 text-white w-full p-3 rounded">
                Add Expense
              </button>
            </form>

            <div className="mt-8 space-y-4">
              {expenses.map((expense) => (
                <div key={expense._id} className="app-soft p-4 rounded">
                  <h3 className="text-xl font-semibold">{expense.title}</h3>
                  <p className="app-muted">Rs. {expense.amount}</p>
                  <p className="app-muted">Paid By: {expense.paidBy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="app-panel p-6 mt-8">
          <h2 className="text-3xl mb-4 font-semibold">Notes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {trip?.notes?.map((note, index) => (
              <div key={`${note}-${index}`} className="app-soft p-4 rounded">
                {note}
              </div>
            ))}
          </div>

          {trip?.notes?.length === 0 && (
            <p className="app-muted">No notes added yet.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default TripDetails;
