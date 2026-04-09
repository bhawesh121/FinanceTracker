const CustomLegend = ({ payload }) => {
  if (!payload || payload.length === 0) return null;

  return (
    <div className="flex flex-wrap justify-center gap-3 mt-5">
      {payload.map((entry, index) => (
        <div
          key={`legend-${index}`}
          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-100 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 cursor-default"
        >
          {/* Dot with inline glow ring */}
          <span
            className="w-3 h-3 rounded-full flex-shrink-0"
            style={{
              backgroundColor: entry.color,
              boxShadow: `0 0 0 3px ${entry.color}30`,
            }}
          />
          <span className="text-xs font-semibold text-gray-600 capitalize tracking-wide">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CustomLegend;