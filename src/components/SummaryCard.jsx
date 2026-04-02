export default function SummaryCard({ title, value }) {
  return (
    <div className="bg-white shadow rounded-2xl p-4">
      <h2 className="text-gray-500">{title}</h2>
      <p className="text-xl font-bold">₹ {value}</p>
    </div>
  );
}