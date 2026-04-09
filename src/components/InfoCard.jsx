const InfoCard = ({ icon, label, value, color }) => {
  // Derive subtle tint classes from the passed `color` bg class
  // e.g. "bg-purple-500" → tint "bg-purple-50", text "text-purple-600"
  const tintMap = {
    "bg-purple-500": { tint: "bg-purple-50", text: "text-purple-600", glow: "shadow-purple-200" },
    "bg-indigo-500": { tint: "bg-indigo-50", text: "text-indigo-600", glow: "shadow-indigo-200" },
    "bg-emerald-500": { tint: "bg-emerald-50", text: "text-emerald-600", glow: "shadow-emerald-200" },
    "bg-teal-500":    { tint: "bg-teal-50",    text: "text-teal-600",    glow: "shadow-teal-200"    },
    "bg-rose-500":    { tint: "bg-rose-50",     text: "text-rose-500",    glow: "shadow-rose-200"    },
    "bg-pink-500":    { tint: "bg-pink-50",     text: "text-pink-500",    glow: "shadow-pink-200"    },
    "bg-orange-500":  { tint: "bg-orange-50",   text: "text-orange-500",  glow: "shadow-orange-200"  },
    "bg-blue-500":    { tint: "bg-blue-50",     text: "text-blue-600",    glow: "shadow-blue-200"    },
  };

  const { tint = "bg-gray-50", text = "text-gray-600", glow = "shadow-gray-200" } =
    tintMap[color] ?? {};

  return (
    <div className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:shadow-gray-100">

      {/* Decorative corner blob */}
      <div
        className={`pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-[0.08] transition-opacity duration-300 group-hover:opacity-[0.14] ${color}`}
      />

      <div className="relative flex items-center gap-4">
        {/* Icon badge */}
        <div
          className={`
            flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl
            text-xl ${color} shadow-lg ${glow}
            transition-transform duration-300 group-hover:scale-110
          `}
        >
          <span className="text-white">{icon}</span>
        </div>

        {/* Text */}
        <div className="min-w-0">
          <p className="mb-0.5 text-xs font-semibold uppercase tracking-widest text-gray-400">
            {label}
          </p>
          <p className="text-2xl font-extrabold tracking-tight text-gray-900 leading-none">
            ₹{value}
          </p>
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className={`absolute bottom-0 left-0 h-0.5 w-0 rounded-full ${color} transition-all duration-500 group-hover:w-full`}
      />
    </div>
  );
};

export default InfoCard;