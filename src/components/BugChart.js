import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

function BugChart({ bugs }) {
  const data = [
    {
      name: "Open",
      value: bugs.filter((b) => b.status === "Open").length,
    },
    {
      name: "In Progress",
      value: bugs.filter((b) => b.status === "In Progress").length,
    },
    {
      name: "Resolved",
      value: bugs.filter((b) => b.status === "Resolved").length,
    },
  ];

  const COLORS = ["#ff4d4f", "#faad14", "#52c41a"];

  return (
    <div className="chart">
      <h2>Bug Analytics</h2>

      <PieChart width={350} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

export default BugChart;
