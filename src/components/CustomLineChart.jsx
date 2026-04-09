import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { addThousandsSeparator } from "../util/util.js";

const CustomLineChart = ({ data }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const dataPoint = payload[0].payload;

      const groupedItemsForTooltip = dataPoint.items.reduce((acc, item) => {
        const { categoryName, amount } = item;
        if (!acc[categoryName]) {
          acc[categoryName] = { categoryName, totalAmount: 0 };
        }
        acc[categoryName].totalAmount += amount;
        return acc;
      }, {});

      const categoriesInTooltip = Object.values(groupedItemsForTooltip);

      return (
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 min-w-[180px]">
          {/* Date label */}
          <p className="text-xs font-bold uppercase tracking-widest text-purple-500 mb-2">
            {label}
          </p>

          {/* Total */}
          <div className="flex items-center justify-between bg-purple-50 rounded-xl px-3 py-2 mb-3">
            <span className="text-xs font-semibold text-gray-500">Total</span>
            <span className="text-sm font-extrabold text-purple-700">
              ₹{addThousandsSeparator(dataPoint.totalAmount)}
            </span>
          </div>

          {/* Category breakdown */}
          {categoriesInTooltip.length > 0 && (
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
                Breakdown
              </p>
              {categoriesInTooltip.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: "#875cf5" }}
                    />
                    <span className="text-xs text-gray-600 truncate max-w-[100px]">
                      {item.categoryName}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-gray-700">
                    ₹{addThousandsSeparator(item.totalAmount)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-2xl p-2">
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#875cf5" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#875cf5" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="4 4"
            stroke="#f3f4f6"
            vertical={false}
          />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#9ca3af", fontWeight: 500 }}
            stroke="none"
            tickLine={false}
            axisLine={false}
          />

          <YAxis
            tick={{ fontSize: 11, fill: "#9ca3af", fontWeight: 500 }}
            stroke="none"
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `₹${addThousandsSeparator(v)}`}
            width={70}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{
              stroke: "#875cf5",
              strokeWidth: 1,
              strokeDasharray: "4 4",
            }}
          />

          <Area
            type="monotone"
            dataKey="totalAmount"
            stroke="#875cf5"
            fill="url(#expenseGradient)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "#fff", stroke: "#875cf5", strokeWidth: 2 }}
            activeDot={{ r: 6, fill: "#875cf5", stroke: "#fff", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomLineChart;