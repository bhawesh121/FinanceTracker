import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import CustomTooltip from "./CustomTooltip.jsx";
import CustomLegend from "./CustomLegend.jsx";

const CustomPieChart = ({ data, label, totalAmount, showTextAnchor, colors }) => {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <PieChart>
        {/* Subtle drop shadow filter */}
        <defs>
          <filter id="pieSliceShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#00000018" />
          </filter>
        </defs>

        <Pie
          data={data}
          dataKey="amount"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={135}
          innerRadius={100}
          labelLine={false}
          strokeWidth={2}
          stroke="#fff"
          filter="url(#pieSliceShadow)"
          paddingAngle={3}
        >
          {data.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={colors[index % colors.length]}
            />
          ))}
        </Pie>

        <Tooltip content={<CustomTooltip />} />
        <Legend content={<CustomLegend />} />

        {/* Centre label */}
        {showTextAnchor && (
          <>
            <text
              x="50%"
              y="50%"
              dy={-18}
              textAnchor="middle"
              fill="#9ca3af"
              fontSize="12px"
              fontWeight="600"
              letterSpacing="0.08em"
              style={{ textTransform: "uppercase" }}
            >
              {label}
            </text>
            <text
              x="50%"
              y="50%"
              dy={14}
              textAnchor="middle"
              fill="#111827"
              fontSize="26px"
              fontWeight="700"
              letterSpacing="-0.02em"
            >
              {totalAmount}
            </text>
          </>
        )}
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CustomPieChart;