
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import ChartCard from "./ChartCard";

function SemesterChart({ data, onSelect }) {
  return (
    <ChartCard title="Semester-wise Performance Trend 📈">
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="semester" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="average"
            stroke="#a78bda"
            strokeWidth={3}
            activeDot={{
              r: 7,
              onClick: (event, payload) => onSelect(payload.payload.semester)
            }}
          />
        </LineChart>
      </ResponsiveContainer>
      <p className="chart-hint">Click a point to view that semester's students.</p>
    </ChartCard>
  );
}

export default SemesterChart;
