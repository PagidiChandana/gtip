import express from "express";

import {
  addItinerary,
  getTripItinerary
} from "../controllers/itineraryController.js";

const router = express.Router();


// ADD ITINERARY
router.post("/add", addItinerary);


// GET TRIP ITINERARY
router.get("/:tripId", getTripItinerary);


export default router;