import { useStore } from "../store/useStore";
import { useState } from "react";

export default function TransactionTable() {
  const { transactions, role } = useStore();
  const [search, setSearch] = useState("");

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-2xl p-4 mt-4">
      <h2 className="font-bold mb-2">Transactions</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search category..."
        className="border p-2 mb-3 w-full rounded dark:bg-gray-700"
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Empty state */}
      {filtered.length === 0 ? (
        <p className="text-gray-500">No transactions found</p>
      ) : (
        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th>Date</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Type</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((t) => (
              <tr key={t.id} className="border-t">
                <td>{t.date}</td>
                <td>{t.category}</td>
                <td>₹ {t.amount}</td>
                <td
                  className={
                    t.type === "income"
                      ? "text-green-500"
                      : "text-red-500"
                  }
                >
                  {t.type}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Admin Button */}
      {role === "admin" && (
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Add Transaction
        </button>
      )}
    </div>
  );
}