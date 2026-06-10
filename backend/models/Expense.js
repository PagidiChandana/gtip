import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Trip",
      required: true
    },

    title: {
      type: String,
      required: true
    },

    amount: {
      type: Number,
      required: true
    },

    paidBy: {
      type: String,
      required: true
    }

  },
  {
    timestamps: true
  }
);

const Expense = mongoose.model(
  "Expense",
  expenseSchema
);

export default Expense;