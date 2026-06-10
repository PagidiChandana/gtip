import express from "express";
import {
  getAdminOverview,
  deleteUserByAdmin,
  deleteTripByAdmin
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/overview", getAdminOverview);

router.delete("/users/:id", deleteUserByAdmin);

router.delete("/trips/:id", deleteTripByAdmin);

export default router;
