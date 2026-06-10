import Expense from "../models/Expense.js";


// ADD EXPENSE
export const addExpense = async (req, res) => {

  try {

    const {
      trip,
      title,
      amount,
      paidBy
    } = req.body;

    const expense = await Expense.create({
      trip,
      title,
      amount,
      paidBy
    });

    res.status(201).json({
      message: "Expense Added",
      expense
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};



// GET TRIP EXPENSES
export const getTripExpenses = async (req, res) => {

  try {

    const expenses = await Expense.find({
      trip: req.params.tripId
    });

    res.status(200).json(expenses);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};