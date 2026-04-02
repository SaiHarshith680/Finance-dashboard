import { useState } from "react";
import { useStore } from "./store/useStore";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
} from "recharts";

function App() {
  const { transactions, addTransaction } = useStore();

  // 🌙 Dark mode (guaranteed working)
  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
  };

  // 🧠 Form state
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Food");

  // 🔍 Search
  const [search, setSearch] = useState("");

  // ➕ Add transaction
  const handleAddTransaction = () => {
    if (!amount || !date) return;

    addTransaction({
      id: Date.now(),
      amount: type === "expense" ? -Number(amount) : Number(amount),
      date,
      category,
      type,
    });

    setAmount("");
    setDate("");
    setCategory("Food");
    setType("income");
  };

  // 💰 Calculations
  const balance = transactions.reduce((a, t) => a + t.amount, 0);
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((a, t) => a + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((a, t) => a + t.amount, 0);

  // 🔍 Filter
  const filtered = transactions.filter((t) =>
    t.category?.toLowerCase().includes(search.toLowerCase())
  );

  // 📊 Pie Data
  const pieData = Object.values(
    transactions.reduce((acc, t) => {
      if (t.amount < 0) {
        acc[t.category] =
          acc[t.category] || { name: t.category, value: 0 };
        acc[t.category].value += Math.abs(t.amount);
      }
      return acc;
    }, {})
  );

  // 💡 Insight
  const highestCategory =
    pieData.length > 0
      ? pieData.sort((a, b) => b.value - a.value)[0].name
      : null;

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white p-6">

      {/* 🌙 Dark Mode Button */}
      <button
        onClick={toggleDark}
        className="mb-4 px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded"
      >
        Toggle Dark Mode
      </button>

      <h1 className="text-3xl font-bold mb-6">💰 Finance Dashboard</h1>

      {/* ➕ Form */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded shadow mb-6">
        <h2 className="mb-4 font-semibold">Add Transaction</h2>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border p-2 rounded w-full"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="border p-2 rounded w-full"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Salary</option>
          </select>

          <button
            onClick={handleAddTransaction}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
      </div>

      {/* 💳 Cards */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <p>Balance</p>
          <h2 className="text-xl font-bold">₹ {balance}</h2>
        </div>

        <div className="bg-green-500 p-4 rounded shadow">
          <p>Income</p>
          <h2 className="text-xl font-bold">₹ {income}</h2>
        </div>

        <div className="bg-red-500 p-4 rounded shadow">
          <p>Expenses</p>
          <h2 className="text-xl font-bold">₹ {expenses}</h2>
        </div>
      </div>

      {/* 📊 Charts */}
      <div className="flex flex-wrap gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="mb-2 font-semibold">Trend</h3>
          <LineChart width={300} height={200} data={transactions}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line dataKey="amount" />
          </LineChart>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="mb-2 font-semibold">Spending</h3>
          <PieChart width={300} height={200}>
            <Pie data={pieData} dataKey="value" outerRadius={80} />
            <Tooltip />
          </PieChart>
        </div>
      </div>

      {/* 📋 Transactions */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded shadow">
        <h2 className="mb-3 font-semibold">Transactions</h2>

        <input
          placeholder="Search category..."
          className="border p-2 mb-3 w-full rounded"
          onChange={(e) => setSearch(e.target.value)}
        />

        {filtered.length === 0 ? (
          <p>No transactions found</p>
        ) : (
          filtered.map((t) => (
            <div
              key={t.id}
              className="flex justify-between border-b py-2"
            >
              <span>{t.date} ({t.category})</span>
              <span
                className={
                  t.amount > 0 ? "text-green-500" : "text-red-500"
                }
              >
                ₹ {t.amount}
              </span>
            </div>
          ))
        )}
      </div>

      {/* 💡 Insights */}
      <div className="bg-white dark:bg-gray-800 p-5 rounded shadow mt-6">
        <h2 className="font-semibold mb-2">Insights</h2>

        {highestCategory ? (
          <p>
            Highest spending category: <b>{highestCategory}</b>
          </p>
        ) : (
          <p>No insights available</p>
        )}
      </div>
    </div>
  );
}

export default App;