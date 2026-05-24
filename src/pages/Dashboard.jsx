import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";

import MainLayout from "../layouts/MainLayout";
import ExpenseChart from "../charts/ExpenseChart";

const Dashboard = () => {

  // TRANSACTIONS

  const [transactions, setTransactions] = useState(() => {

    const savedTransactions =
      localStorage.getItem("transactions");

    return savedTransactions
      ? JSON.parse(savedTransactions)
      : [
          {
            id: 1,
            title: "Shopping",
            amount: -2500,
            category: "Shopping",
            date: "21 May 2026",
          },

          {
            id: 2,
            title: "Salary",
            amount: 50000,
            category: "Salary",
            date: "20 May 2026",
          },
        ];
  });

  // FORM STATES

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] =
    useState("Food");

  // SAVINGS GOAL

  const [savingsGoal, setSavingsGoal] =
    useState(50000);

  // NOTES

  const [notes, setNotes] = useState(
    localStorage.getItem("notes") || ""
  );

  // SAVE TRANSACTIONS

  useEffect(() => {

    localStorage.setItem(
      "transactions",
      JSON.stringify(transactions)
    );

  }, [transactions]);

  // SAVE NOTES

  useEffect(() => {

    localStorage.setItem(
      "notes",
      notes
    );

  }, [notes]);

  // ADD TRANSACTION

  const addTransaction = () => {

    if (!title || !amount) {

      alert("Please fill all fields");
      return;

    }

    const newTransaction = {

      id: Date.now(),

      title: title,

      amount: Number(amount),

      category: category,

      date: new Date().toLocaleDateString(),

    };

    setTransactions([
      newTransaction,
      ...transactions,
    ]);

    setTitle("");
    setAmount("");
    setCategory("Food");

  };

  // DELETE TRANSACTION

  const deleteTransaction = (id) => {

    const updatedTransactions =
      transactions.filter(
        (item) => item.id !== id
      );

    setTransactions(updatedTransactions);

  };

  // TOTALS

  const income = transactions
    .filter((item) => item.amount > 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.amount < 0)
    .reduce((acc, item) => acc + item.amount, 0);

  const balance = income + expenses;

  return (

    <MainLayout>

      {/* HEADER */}

      <h1 className="text-4xl font-bold mb-8">
        AshFin Tracker Dashboard
      </h1>

      {/* CARDS */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        {/* BALANCE */}

        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-6 rounded-3xl shadow-xl hover:scale-105 transition duration-300">

          <h2 className="text-lg">
            Total Balance
          </h2>

          <p className="text-3xl font-bold mt-4">
            ₹{balance}
          </p>

        </div>

        {/* INCOME */}

        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-3xl shadow-xl hover:scale-105 transition duration-300">

          <h2 className="text-lg">
            Income
          </h2>

          <p className="text-3xl font-bold mt-4">
            ₹{income}
          </p>

        </div>

        {/* EXPENSES */}

        <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white p-6 rounded-3xl shadow-xl hover:scale-105 transition duration-300">

          <h2 className="text-lg">
            Expenses
          </h2>

          <p className="text-3xl font-bold mt-4">
            ₹{Math.abs(expenses)}
          </p>

        </div>

      </div>

      {/* ADD TRANSACTION */}

      <div className="bg-white p-6 rounded-3xl shadow-xl mb-10">

        <h2 className="text-2xl font-bold mb-6">
          Add Transaction
        </h2>

        <div className="grid md:grid-cols-4 gap-4">

          {/* TITLE */}

          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

          {/* AMOUNT */}

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            className="border p-3 rounded-xl"
          />

          {/* CATEGORY */}

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="border p-3 rounded-xl"
          >

            <option>Food</option>

            <option>Travel</option>

            <option>Shopping</option>

            <option>Salary</option>

            <option>Bills</option>

          </select>

          {/* BUTTON */}

          <button
            onClick={addTransaction}
            className="bg-blue-600 text-white rounded-xl hover:bg-blue-700"
          >
            Add
          </button>

        </div>

        <p className="text-sm text-gray-500 mt-3">
          Use negative amount for expenses.
        </p>

      </div>

      {/* TRANSACTION TABLE */}

      <div className="bg-white p-6 rounded-3xl shadow-xl">

        <h2 className="text-2xl font-bold mb-6">
          Recent Transactions
        </h2>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="text-left p-3">
                  Title
                </th>

                <th className="text-left p-3">
                  Amount
                </th>

                <th className="text-left p-3">
                  Category
                </th>

                <th className="text-left p-3">
                  Date
                </th>

                <th className="text-left p-3">
                  Delete
                </th>

              </tr>

            </thead>

            <tbody>

              {transactions.map((item) => (

                <tr
                  key={item.id}
                  className="border-b hover:bg-gray-100"
                >

                  {/* TITLE */}

                  <td className="p-3">
                    {item.title}
                  </td>

                  {/* AMOUNT */}

                  <td
                    className={`p-3 font-bold ${
                      item.amount > 0
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    ₹{item.amount}
                  </td>

                  {/* CATEGORY */}

                  <td className="p-3">
                    {item.category}
                  </td>

                  {/* DATE */}

                  <td className="p-3">
                    {item.date}
                  </td>

                  {/* DELETE */}

                  <td className="p-3">

                    <button
                      onClick={() =>
                        deleteTransaction(item.id)
                      }
                      className="text-red-500 hover:text-red-700"
                    >
                      <FaTrash />
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* CHART */}

      <div className="mt-10">

        <ExpenseChart
          transactions={transactions}
        />

      </div>

      {/* SAVINGS GOAL */}

      <div className="bg-white p-6 rounded-3xl shadow-xl mt-10">

        <h2 className="text-2xl font-bold mb-4">
          Savings Goal
        </h2>

        <p className="text-lg">
          Goal: ₹{savingsGoal}
        </p>

        <p className="text-lg text-green-600 mt-2">
          Current Savings: ₹{balance}
        </p>

      </div>

      {/* NOTES */}

      <div className="bg-white p-6 rounded-3xl shadow-xl mt-10">

        <h2 className="text-2xl font-bold mb-4">
          Financial Notes
        </h2>

        <textarea
          value={notes}
          onChange={(e) =>
            setNotes(e.target.value)
          }
          placeholder="Write your financial notes..."
          className="w-full border p-4 rounded-xl h-32"
        />

      </div>

      {/* MONTHLY REPORT */}

      <div className="bg-white p-6 rounded-3xl shadow-xl mt-10 mb-10">

        <h2 className="text-2xl font-bold mb-4">
          Monthly Report
        </h2>

        <p className="text-gray-600 text-lg">

          Your total savings this month is:

          <span className="font-bold text-green-600">

            {" "}₹{balance}

          </span>

        </p>

      </div>

    </MainLayout>
  );
};

export default Dashboard;