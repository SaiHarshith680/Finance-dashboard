import { PieChart, Pie, Cell, Tooltip } from "recharts";
import { useStore } from "../../store/useStore";

export default function CategoryChart() {
  const { transactions } = useStore();

  const dataMap = {};

  transactions.forEach((t) => {
    if (t.type === "expense") {
      dataMap[t.category] = (dataMap[t.category] || 0) + t.amount;
    }
  });

  const data = Object.keys(dataMap).map((key) => ({
    name: key,
    value: dataMap[key],
  }));

  return (
    <div className="bg-white p-4 rounded-2xl shadow">
      <h2 className="font-bold mb-2">Spending Breakdown</h2>
      <PieChart width={300} height={250}>
        <Pie data={data} dataKey="value" outerRadius={80}>
          {data.map((_, i) => (
            <Cell key={i} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}