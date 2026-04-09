import { ArrowRight, TrendingUp, TrendingDown, Banknote, ReceiptText } from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard.jsx";
import moment from "moment";

const Transactions = ({ transactions, onMore, type, title }) => {
  const isIncome = type === "income";
  const recent = transactions?.slice(0, 5) ?? [];
  const count = recent.length;
  const total = recent.reduce((s, t) => s + (t.amount || 0), 0);

  const theme = isIncome
    ? {
        gradientFrom: "from-emerald-400",
        gradientTo: "to-teal-500",
        glow: "shadow-emerald-200",
        blob: "#10b981",
        pill: "bg-emerald-50 text-emerald-600",
        icon: <Banknote size={18} className="text-white" />,
        accent: "from-emerald-400 to-teal-400",
        hover: "hover:bg-emerald-50/40",
        btn: "from-emerald-500 to-teal-500 shadow-emerald-200 hover:shadow-emerald-300",
        footerText: "text-emerald-600",
        trending: <TrendingUp size={13} />,
      }
    : {
        gradientFrom: "from-rose-500",
        gradientTo: "to-pink-500",
        glow: "shadow-rose-200",
        blob: "#f43f5e",
        pill: "bg-rose-50 text-rose-500",
        icon: <ReceiptText size={18} className="text-white" />,
        accent: "from-rose-400 to-pink-400",
        hover: "hover:bg-rose-50/40",
        btn: "from-rose-500 to-pink-500 shadow-rose-200 hover:shadow-rose-300",
        footerText: "text-rose-500",
        trending: <TrendingDown size={13} />,
      };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

      {/* Decorative blob */}
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-[0.07]"
        style={{ background: `radial-gradient(circle, ${theme.blob}, transparent)` }}
      />

      {/* ── Header ── */}
      <div className="relative flex items-center justify-between border-b border-gray-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${theme.gradientFrom} ${theme.gradientTo} shadow-md ${theme.glow}`}
          >
            {theme.icon}
          </div>
          <div>
            <h5 className="text-base font-extrabold tracking-tight text-gray-900">{title}</h5>
            <p className="text-xs text-gray-400">
              Last {count} transaction{count !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Total pill + button */}
        <div className="flex items-center gap-2">
          <div className={`hidden sm:flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${theme.pill}`}>
            {theme.trending}
            ₹{total.toLocaleString("en-IN")}
          </div>

          <button
            onClick={onMore}
            className={`group flex items-center gap-1.5 rounded-xl bg-gradient-to-r ${theme.btn} px-4 py-2 text-xs font-bold text-white shadow-md transition-all duration-200 hover:-translate-y-px hover:shadow-lg`}
          >
            View All
            <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* ── List ── */}
      {count === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-300">
            {isIncome ? <Banknote size={26} /> : <ReceiptText size={26} />}
          </div>
          <p className="text-sm font-semibold text-gray-400">No {type} records yet</p>
          <p className="text-xs text-gray-300">Your recent {type} activity will appear here</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-50 px-2 pb-2 mt-2">
          {recent.map((item) => (
            <div
              key={item.id}
              className={`group relative rounded-xl transition-colors duration-150 ${theme.hover}`}
            >
              {/* Left accent bar */}
              <div
                className={`absolute inset-y-0 left-0 w-0.5 scale-y-0 rounded-full bg-gradient-to-b ${theme.accent} transition-transform duration-200 group-hover:scale-y-100`}
              />
              <TransactionInfoCard
                title={item.name}
                icon={item.icon}
                date={moment(item.date).format("Do MMM YYYY")}
                amount={item.amount}
                type={type}
                hideDeleteBtn
              />
            </div>
          ))}
        </div>
      )}

      {/* ── Footer ── */}
      {count > 0 && (
        <div className="flex items-center justify-between border-t border-gray-50 bg-gray-50/60 px-6 py-3">
          <p className="text-xs text-gray-400">
            Showing latest <span className="font-semibold text-gray-600">{count}</span> entries
          </p>
          <button
            onClick={onMore}
            className={`flex items-center gap-1 text-xs font-semibold transition-colors ${theme.footerText} hover:opacity-80`}
          >
            See full history
            <ArrowRight size={11} />
          </button>
        </div>
      )}
    </div>
  );
};

export default Transactions;