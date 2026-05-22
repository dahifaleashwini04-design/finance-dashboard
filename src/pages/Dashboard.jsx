import React, { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";
import MainLayout from "../layouts/MainLayout";
import ExpenseChart from "../charts/ExpenseChart";


const Dashboard = () => {
    const deleteTransaction = (id) => {
  const updatedTransactions = transactions.filter(
    (item) => item.id !== id
  );

  setTransactions(updatedTransactions);
};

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
          date: "21 May 2026",
        },
        {
          id: 2,
          title: "Salary",
          amount: 50000,
          date: "20 May 2026",
        },
      ];
});

useEffect(() => {
  localStorage.setItem(
    "transactions",
    JSON.stringify(transactions)
  );
}, [transactions]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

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
      date: new Date().toLocaleDateString(),
    };

    setTransactions([newTransaction, ...transactions]);

    setTitle("");
    setAmount("");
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

      <h1 className="text-4xl font-bold mb-8">
        Dashboard
      </h1>

      {/* CARDS */}

      <div className="grid grid-cols-3 gap-6 mb-10">

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h2 className="text-gray-500">
            Total Balance
          </h2>

          <p className="text-3xl font-bold mt-4">
            ₹{balance}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h2 className="text-gray-500">
            Income
          </h2>

          <p className="text-3xl font-bold text-green-600 mt-4">
            ₹{income}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <h2 className="text-gray-500">
            Expenses
          </h2>

          <p className="text-3xl font-bold text-red-500 mt-4">
            ₹{Math.abs(expenses)}
          </p>
        </div>

      </div>

      {/* FORM */}

      <div className="bg-white p-6 rounded-3xl shadow-lg mb-10">

        <h2 className="text-2xl font-bold mb-6">
          Add Transaction
        </h2>

        <div className="grid grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Enter title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-3 rounded-xl"
          />

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-3 rounded-xl"
          />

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

      <div className="bg-white p-6 rounded-3xl shadow-lg">

        <h2 className="text-2xl font-bold mb-6">
          Recent Transactions
        </h2>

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

                <td className="p-3">
                  {item.title}
                </td>

                <td
                  className={`p-3 font-bold ${
                    item.amount > 0
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  ₹{item.amount}
                </td>

               <td className="p-3">
  {item.date}
</td>

<td className="p-3">

  <button
    onClick={() => deleteTransaction(item.id)}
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

      <div className="mt-10">
     <ExpenseChart transactions={transactions} />
     </div>

    </MainLayout>
  );
};

export default Dashboard;