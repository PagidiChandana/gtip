import User from "../models/User.js";
import Trip from "../models/Trip.js";
import Expense from "../models/Expense.js";
import Itinerary from "../models/Itinerary.js";

const requireAdmin = async (adminId) => {
  if (!adminId) {
    return null;
  }

  return User.findOne({
    _id: adminId,
    isAdmin: true
  });
};

export const getAdminOverview = async (req, res) => {
  try {
    const admin = await requireAdmin(req.query.adminId);

    if (!admin) {
      return res.status(401).json({
        message: "Admin access required"
      });
    }

    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });
    const trips = await Trip.find()
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
    const totalBudget = trips.reduce(
      (sum, trip) => sum + Number(trip.budget || 0),
      0
    );

    res.status(200).json({
      users,
      trips,
      stats: {
        totalUsers: users.length,
        totalTrips: trips.length,
        totalBudget,
        plannedTrips: trips.filter((trip) => trip.status === "Planned").length,
        ongoingTrips: trips.filter((trip) => trip.status === "Ongoing").length,
        completedTrips: trips.filter((trip) => trip.status === "Completed").length
      }
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const deleteUserByAdmin = async (req, res) => {
  try {
    const admin = await requireAdmin(req.body.adminId);

    if (!admin) {
      return res.status(401).json({
        message: "Admin access required"
      });
    }

    if (admin._id.toString() === req.params.id) {
      return res.status(400).json({
        message: "Admin cannot delete their own account"
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    const trips = await Trip.find({ createdBy: req.params.id }).select("_id");
    const tripIds = trips.map((trip) => trip._id);

    await Expense.deleteMany({ trip: { $in: tripIds } });
    await Itinerary.deleteMany({ trip: { $in: tripIds } });
    await Trip.deleteMany({ createdBy: req.params.id });
    await user.deleteOne();

    res.status(200).json({
      message: "User and related trips deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

export const deleteTripByAdmin = async (req, res) => {
  try {
    const admin = await requireAdmin(req.body.adminId);

    if (!admin) {
      return res.status(401).json({
        message: "Admin access required"
      });
    }

    const trip = await Trip.findById(req.params.id);

    if (!trip) {
      return res.status(404).json({
        message: "Trip not found"
      });
    }

    await Expense.deleteMany({ trip: req.params.id });
    await Itinerary.deleteMany({ trip: req.params.id });
    await trip.deleteOne();

    res.status(200).json({
      message: "Trip deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
