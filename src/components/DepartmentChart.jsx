
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import ChartCard from "./ChartCard";

function DepartmentChart({ data, onSelect }) {
  return (
    <ChartCard title="Department-wise Average Marks 📚">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={data}
          margin={{ top: 10, right: 10, left: 0, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="department" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Bar
            dataKey="average"
            fill="#65b9a4"
            radius={[8, 8, 0, 0]}
            onClick={(item) => onSelect(item.department)}
            cursor="pointer"
          />
        </BarChart>
      </ResponsiveContainer>
      <p className="chart-hint">Click a bar to view that department's students.</p>
    </ChartCard>
  );
}

export default DepartmentChart;
