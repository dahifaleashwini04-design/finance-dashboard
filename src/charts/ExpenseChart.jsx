import React from "react";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Pie } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

const ExpenseChart = ({ transactions }) => {

  const expenseTransactions = transactions.filter(
    (item) => item.amount < 0
  );

  const data = {
    labels: expenseTransactions.map(
      (item) => item.title
    ),

    datasets: [
      {
        data: expenseTransactions.map(
          (item) => Math.abs(item.amount)
        ),

        backgroundColor: [
          "#3B82F6",
          "#EF4444",
          "#10B981",
          "#F59E0B",
          "#8B5CF6",
        ],

        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-lg">

      <h2 className="text-2xl font-bold mb-6">
        Expense Analytics
      </h2>

      <div className="w-[400px] mx-auto">
        <Pie data={data} />
      </div>

    </div>
  );
};

export default ExpenseChart;