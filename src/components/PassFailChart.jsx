
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

import ChartCard from "./ChartCard";

const COLORS = ["#72c6a7", "#f28b9b"];

function PassFailChart({ data, onSelect }) {
  return (
    <ChartCard title="Pass / Fail Distribution 🎯">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={85}
            label
            onClick={(item) => onSelect(item.name)}
            cursor="pointer"
          >
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      <p className="chart-hint">Click Pass or Fail to view those students.</p>
    </ChartCard>
  );
}

export default PassFailChart;
