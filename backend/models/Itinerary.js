import mongoose from "mongoose";

const itinerarySchema = new mongoose.Schema(
  {
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trip",
      required: true
    },

    day: {
      type: Number,
      required: true
    },

    activity: {
      type: String,
      required: true
    }

  },
  {
    timestamps: true
  }
);

const Itinerary = mongoose.model(
  "Itinerary",
  itinerarySchema
);

export default Itinerary;