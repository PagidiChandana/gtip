import Itinerary from "../models/Itinerary.js";


// ADD ITINERARY
export const addItinerary = async (req, res) => {

  try {

    const {
      trip,
      day,
      activity
    } = req.body;

    const itinerary = await Itinerary.create({
      trip,
      day,
      activity
    });

    res.status(201).json({
      message: "Itinerary Added",
      itinerary
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};



// GET TRIP ITINERARY
export const getTripItinerary = async (req, res) => {

  try {

    const itineraries = await Itinerary.find({
      trip: req.params.tripId
    });

    res.status(200).json(itineraries);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};