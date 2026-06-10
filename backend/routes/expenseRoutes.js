import express from "express";

import {
  addExpense,
  getTripExpenses
} from "../controllers/expenseController.js";

const router = express.Router();


// ADD EXPENSE
router.post("/add", addExpense);


// GET EXPENSES
router.get("/:tripId", getTripExpenses);


export default router;