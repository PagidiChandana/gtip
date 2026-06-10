import express from "express";

import {
  createTrip,
  getTrips,
  getTripById,
  deleteTrip,
  updateTrip
} from "../controllers/tripController.js";

const router = express.Router();



// CREATE TRIP
router.post("/create", createTrip);



// GET SINGLE TRIP
router.get("/single/:id", getTripById);



// GET USER TRIPS
router.get("/:userId", getTrips);



// UPDATE TRIP
router.put("/:id", updateTrip);



// DELETE TRIP
router.delete("/:id", deleteTrip);



export default router;
