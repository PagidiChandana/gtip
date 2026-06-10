import mongoose from "mongoose";

const tripSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    destination: {
      type: String,
      required: true
    },

    startDate: {
      type: Date,
      required: true
    },

    endDate: {
      type: Date,
      required: true
    },

    budget: {
      type: Number,
      required: true
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },

    members: [
      {
        type: String
      }
    ],

    status: {
      type: String,
      enum: ["Planned", "Ongoing", "Completed"],
      default: "Planned"
    },

    destinationImage: {
      type: String,
      default: ""
    },

    groupPhoto: {
      type: String,
      default: ""
    },

    notes: [
      {
        type: String
      }
    ],

    notificationEmail: {
      type: String,
      default: ""
    }

  },
  {
    timestamps: true
  }
);

const Trip = mongoose.model("Trip", tripSchema);

export default Trip;
