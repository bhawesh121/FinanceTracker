import { ArrowRight, Clock, TrendingUp, TrendingDown } from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard.jsx";
import moment from "moment";

const RecentTransactions = ({ transactions, onMore }) => {
  const recent = transactions?.slice(0, 5) ?? [];
  const count = recent.length;

  // Quick summary
  const totalIncome = recent
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + (t.amount || 0), 0);
  const totalExpense = recent
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + (t.amount || 0), 0);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

      {/* Decorative blob */}
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-[0.06]"
        style={{ background: "radial-gradient(circle, #7c3aed, #6366f1)" }}
      />

      {/* ── Header ── */}
      <div className="relative flex items-center justify-between border-b border-gray-100 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 shadow-md shadow-purple-200">
            <Clock size={18} className="text-white" />
          </div>
          <div>
            <h4 className="text-base font-extrabold tracking-tight text-gray-900">
              Recent Transactions
            </h4>
            <p className="text-xs text-gray-400">Last {count} transaction{count !== 1 ? "s" : ""}</p>
          </div>
        </div>

        <button
          onClick={onMore}
          className="group flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 px-4 py-2 text-xs font-bold text-white shadow-md shadow-purple-200 transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-purple-300"
        >
          View All
          <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      {/* ── Mini stat strip ── */}
      {count > 0 && (
        <div className="mx-6 mt-4 mb-2 grid grid-cols-2 gap-3">
          <div className="flex items-center justify-between rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
              <TrendingUp size={13} />
              Income
            </div>
            <span className="text-sm font-extrabold text-gray-900">
              ₹{totalIncome.toLocaleString("en-IN")}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-rose-100 bg-rose-50 px-4 py-2.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-500">
              <TrendingDown size={13} />
              Expense
            </div>
            <span className="text-sm font-extrabold text-gray-900">
              ₹{totalExpense.toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      )}

      {/* ── Transaction list ── */}
      {count === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-300">
            <Clock size={26} />
          </div>
          <p className="text-sm font-semibold text-gray-400">No transactions yet</p>
          <p className="text-xs text-gray-300">Your recent activity will appear here</p>
        </div>
      ) : (
        <div className="divide-y divide-gray-50 px-2 pb-2 mt-2">
          {recent.map((item, idx) => (
            <div
              key={item.id}
              className="group relative transition-colors duration-150 hover:bg-purple-50/40 rounded-xl"
              style={{ animationDelay: `${idx * 60}ms` }}
            >
              {/* Left accent bar */}
              <div
                className={`absolute inset-y-0 left-0 w-0.5 scale-y-0 rounded-full transition-transform duration-200 group-hover:scale-y-100 ${
                  item.type === "income"
                    ? "bg-gradient-to-b from-emerald-400 to-teal-400"
                    : "bg-gradient-to-b from-rose-400 to-pink-400"
                }`}
              />
              <TransactionInfoCard
                title={item.name}
                icon={item.icon}
                date={moment(item.date).format("Do MMM YYYY")}
                amount={item.amount}
                type={item.type}
                hideDeleteBtn
              />
            </div>
          ))}
        </div>
      )}

      {/* ── Footer bar ── */}
      {count > 0 && (
        <div className="flex items-center justify-between border-t border-gray-50 bg-gray-50/60 px-6 py-3">
          <p className="text-xs text-gray-400">
            Showing latest <span className="font-semibold text-gray-600">{count}</span> entries
          </p>
          <button
            onClick={onMore}
            className="flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-indigo-600 transition-colors"
          >
            See full history
            <ArrowRight size={11} />
          </button>
        </div>
      )}
    </div>
  );
};

export default RecentTransactions;