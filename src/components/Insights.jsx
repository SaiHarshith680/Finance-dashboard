import { useStore } from "../store/useStore";

export default function Insights() {
  const { transactions } = useStore();

  const expenseMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      expenseMap[t.category] =
        (expenseMap[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.entries(expenseMap).sort(
    (a, b) => b[1] - a[1]
  )[0];

  return (
    <div className="bg-white p-4 rounded-2xl shadow mt-6">
      <h2 className="font-bold text-lg mb-2">Insights</h2>

      {highest ? (
        <p>
          Highest spending: <b>{highest[0]}</b> (₹ {highest[1]})
        </p>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
}