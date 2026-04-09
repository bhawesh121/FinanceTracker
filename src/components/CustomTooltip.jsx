import { addThousandsSeparator } from "../util/util.js";

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const { name, value, color } = payload[0];

    return (
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 min-w-[160px]">
        {/* Category name */}
        <div className="flex items-center gap-2 mb-3">
          <span
            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
            style={{
              backgroundColor: color,
              boxShadow: `0 0 0 3px ${color}30`,
            }}
          />
          <p className="text-xs font-bold uppercase tracking-widest truncate"
            style={{ color }}>
            {name}
          </p>
        </div>

        {/* Amount */}
        <div className="flex items-center justify-between bg-gray-50 rounded-xl px-3 py-2">
          <span className="text-xs font-semibold text-gray-400">Amount</span>
          <span className="text-sm font-extrabold text-gray-800">
            ₹{addThousandsSeparator(value)}
          </span>
        </div>
      </div>
    );
  }
  return null;
};

export default CustomTooltip;