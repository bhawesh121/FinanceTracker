import moment from "moment";
import { Download, Mail, ReceiptText, TrendingDown, ArrowUpRight } from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard.jsx";

const ExpenseList = ({ transactions, onDelete, onDownload, onEmail }) => {
  const total = transactions?.reduce((sum, t) => sum + (t.amount || 0), 0) ?? 0;
  const count = transactions?.length ?? 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

      {/* ── Decorative top-right blob ── */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #a78bfa, #6366f1)" }}
      />

      {/* ── Header ── */}
      <div className="relative flex flex-col gap-4 border-b border-gray-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {/* icon badge */}
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 shadow-md shadow-purple-200">
            <ReceiptText size={18} className="text-white" />
          </div>
          <div>
            <h5 className="text-base font-extrabold tracking-tight text-gray-900">
              All Expenses
            </h5>
            <p className="text-xs text-gray-400">
              {count} transaction{count !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Summary pill + actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* total pill */}
          <div className="flex items-center gap-1.5 rounded-full bg-red-50 px-3.5 py-1.5 text-xs font-bold text-red-500">
            <TrendingDown size={13} />
            ₹{total.toLocaleString("en-IN")}
          </div>

          <button
            onClick={onEmail}
            className="group flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-600 transition-all duration-200 hover:border-purple-300 hover:bg-purple-50 hover:text-purple-700 hover:shadow-sm"
          >
            <Mail size={13} className="transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
            Email
          </button>

          <button
            onClick={onDownload}
            className="group flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-500 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-purple-200 transition-all duration-200 hover:shadow-lg hover:shadow-purple-300 hover:-translate-y-px"
          >
            <Download size={13} className="transition-transform duration-200 group-hover:translate-y-px" />
            Download
          </button>
        </div>
      </div>

      {/* ── List ── */}
      {count === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-300">
            <ReceiptText size={28} />
          </div>
          <p className="text-sm font-semibold text-gray-400">No expenses yet</p>
          <p className="text-xs text-gray-300">Add your first expense to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 divide-y divide-gray-50 md:grid-cols-2 md:divide-y-0">
          {transactions.map((expense, idx) => (
            <div
              key={expense.id}
              className={`
                group relative transition-colors duration-150 hover:bg-purple-50/50
                ${idx % 2 === 0 && idx + 1 < count ? "md:border-r md:border-gray-50" : ""}
              `}
            >
              {/* subtle left accent on hover */}
              <div className="absolute inset-y-0 left-0 w-0.5 scale-y-0 rounded-full bg-gradient-to-b from-purple-500 to-indigo-400 transition-transform duration-200 group-hover:scale-y-100" />

              <TransactionInfoCard
                title={expense.name}
                icon={expense.icon}
                date={moment(expense.date).format("Do MMM YYYY")}
                amount={expense.amount}
                type="expense"
                onDelete={() => onDelete(expense.id)}
              />
            </div>
          ))}
        </div>
      )}

      {/* ── Footer bar ── */}
      {count > 0 && (
        <div className="flex items-center justify-between border-t border-gray-50 bg-gray-50/60 px-6 py-3">
          <p className="text-xs text-gray-400">
            Showing <span className="font-semibold text-gray-600">{count}</span> expense{count !== 1 ? "s" : ""}
          </p>
          <div className="flex items-center gap-1 text-xs font-semibold text-purple-600">
            <ArrowUpRight size={12} />
            Total: ₹{total.toLocaleString("en-IN")}
          </div>
        </div>
      )}
    </div>
  );
};

export default ExpenseList;