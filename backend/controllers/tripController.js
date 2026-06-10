import Trip from "../models/Trip.js";
import User from "../models/User.js";
import { sendEmailNotification } from "../utils/emailService.js";



// CREATE TRIP
export const createTrip = async (req, res) => {

  try {

    const {
      title,
      destination,
      startDate,
      endDate,
      budget,
      members,
      status,
      createdBy,
      destinationImage,
      groupPhoto,
      notes,
      notificationEmail
    } = req.body;

    const owner = await User.findById(createdBy);
    const cleanMembers = Array.isArray(members)
      ? members.filter(Boolean)
      : [];
    const cleanNotes = Array.isArray(notes)
      ? notes.filter(Boolean)
      : [];



    const trip = await Trip.create({
      title,
      destination,
      startDate,
      endDate,
      budget,
      members: cleanMembers,
      status: status || "Planned",
      createdBy,
      destinationImage,
      groupPhoto,
      notes: cleanNotes,
      notificationEmail: notificationEmail || owner?.email || ""
    });

    await sendEmailNotification({
      to: trip.notificationEmail,
      subject: `Trip created: ${trip.title}`,
      message: `${trip.title} to ${trip.destination} was created with ${trip.members.length} member(s).`
    });



    res.status(201).json({
      message: "Trip Created Successfully",
      trip
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};




// GET USER TRIPS
export const getTrips = async (req, res) => {

  try {

    const trips = await Trip.find({
      createdBy: req.params.userId
    });



    res.status(200).json(trips);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};




// DELETE TRIP
export const deleteTrip = async (req, res) => {

  try {

    const { userId } = req.body;



    const trip = await Trip.findById(req.params.id);

    if (!trip) {

      return res.status(404).json({
        message: "Trip not found"
      });

    }



    if (trip.createdBy.toString() !== userId) {

      return res.status(401).json({
        message: "Unauthorized"
      });

    }
    await trip.deleteOne();

    res.status(200).json({
      message: "Trip Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};




// UPDATE TRIP
export const updateTrip = async (req, res) => {

  try {

    const { userId } = req.body;



    const trip = await Trip.findById(req.params.id);

    if (!trip) {

      return res.status(404).json({
        message: "Trip not found"
      });

    }



    if (trip.createdBy.toString() !== userId) {

      return res.status(401).json({
        message: "Unauthorized"
      });

    }



    trip.title =
      req.body.title || trip.title;

    trip.destination =
      req.body.destination || trip.destination;

    trip.startDate =
      req.body.startDate || trip.startDate;

    trip.endDate =
      req.body.endDate || trip.endDate;

    trip.budget =
      req.body.budget || trip.budget;

    const previousMembers = [...(trip.members || [])];

    trip.members =
      Array.isArray(req.body.members)
        ? req.body.members.filter(Boolean)
        : trip.members;

    trip.status =
      req.body.status || trip.status;

    trip.destinationImage =
      req.body.destinationImage ?? trip.destinationImage;

    trip.groupPhoto =
      req.body.groupPhoto ?? trip.groupPhoto;

    trip.notes =
      Array.isArray(req.body.notes)
        ? req.body.notes.filter(Boolean)
        : trip.notes;

    trip.notificationEmail =
      req.body.notificationEmail ?? trip.notificationEmail;



    const updatedTrip = await trip.save();

    const previousMemberNames = previousMembers.map((member) =>
      member.toLowerCase()
    );
    const addedMembers = trip.members.filter(
      (member) => !previousMemberNames.includes(member.toLowerCase())
    );

    if (addedMembers.length > 0) {
      await sendEmailNotification({
        to: updatedTrip.notificationEmail,
        subject: `Member added to ${updatedTrip.title}`,
        message: `New member(s) added: ${addedMembers.join(", ")}.`
      });
    }



    res.status(200).json({
      message: "Trip Updated Successfully",
      updatedTrip
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};




// GET SINGLE TRIP
export const getTripById = async (req, res) => {

  try {

    const trip = await Trip.findById(req.params.id);

    if (!trip) {

      return res.status(404).json({
        message: "Trip not found"
      });

    }

    res.status(200).json(trip);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};
