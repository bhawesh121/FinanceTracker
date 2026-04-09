import { PieChart, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import CustomPieChart from "./CustomPieChart.jsx";
import { addThousandsSeparator } from "../util/util.js";

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {
  const COLORS = ["#7c3aed", "#f43f5e", "#10b981"];

  const balanceData = [
    { name: "Total Balance", amount: totalBalance },
    { name: "Total Expenses", amount: totalExpense },
    { name: "Total Income", amount: totalIncome },
  ];

  const stats = [
    {
      label: "Total Balance",
      value: `₹${addThousandsSeparator(totalBalance)}`,
      icon: <Wallet size={14} />,
      color: "text-purple-600",
      bg: "bg-purple-50",
      dot: "bg-purple-500",
      border: "border-purple-100",
    },
    {
      label: "Total Income",
      value: `₹${addThousandsSeparator(totalIncome)}`,
      icon: <TrendingUp size={14} />,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      dot: "bg-emerald-500",
      border: "border-emerald-100",
    },
    {
      label: "Total Expenses",
      value: `₹${addThousandsSeparator(totalExpense)}`,
      icon: <TrendingDown size={14} />,
      color: "text-rose-500",
      bg: "bg-rose-50",
      dot: "bg-rose-500",
      border: "border-rose-100",
    },
  ];

  // Savings rate
  const savingsRate =
    totalIncome > 0
      ? Math.max(0, Math.round(((totalIncome - totalExpense) / totalIncome) * 100))
      : 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

      {/* Decorative blob */}
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-[0.07]"
        style={{ background: "radial-gradient(circle, #7c3aed, #6366f1)" }}
      />

      {/* ── Header ── */}
      <div className="relative flex items-center gap-3 px-6 pt-6 pb-4">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 shadow-md shadow-purple-200">
          <PieChart size={18} className="text-white" />
        </div>
        <div>
          <h5 className="text-base font-extrabold tracking-tight text-gray-900">
            Financial Overview
          </h5>
          <p className="text-xs text-gray-400 mt-0.5">Your money at a glance</p>
        </div>
      </div>

      {/* ── Pie chart ── */}
      <div className="px-4">
        <CustomPieChart
          data={balanceData}
          label="Total Balance"
          totalAmount={`₹${addThousandsSeparator(totalBalance)}`}
          colors={COLORS}
          showTextAnchor
        />
      </div>

      {/* ── Stat cards ── */}
      <div className="mx-6 mb-5 grid grid-cols-1 gap-3">
        {stats.map((s, i) => (
          <div
            key={i}
            className={`flex items-center justify-between rounded-2xl border ${s.border} ${s.bg} px-4 py-3`}
          >
            <div className="flex items-center gap-2.5">
              <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${s.dot}`} />
              <span className={`flex items-center gap-1.5 text-xs font-semibold ${s.color}`}>
                {s.icon}
                {s.label}
              </span>
            </div>
            <span className="text-sm font-extrabold text-gray-900">{s.value}</span>
          </div>
        ))}
      </div>

      {/* ── Savings rate bar ── */}
      <div className="mx-6 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-gray-500">Savings Rate</span>
          <span className={`text-xs font-bold ${savingsRate >= 20 ? "text-emerald-600" : "text-orange-500"}`}>
            {savingsRate}%
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              savingsRate >= 20
                ? "bg-gradient-to-r from-emerald-400 to-emerald-500"
                : "bg-gradient-to-r from-orange-400 to-amber-400"
            }`}
            style={{ width: `${Math.min(savingsRate, 100)}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs text-gray-400">
          {savingsRate >= 20
            ? "Great job! You're saving well this period."
            : "Try to save at least 20% of your income."}
        </p>
      </div>

      {/* ── Footer bar ── */}
      <div className="flex items-center justify-between border-t border-gray-50 bg-gray-50/60 px-6 py-3">
        <p className="text-xs text-gray-400">All-time summary</p>
        <div className="flex items-center gap-3">
          {[
            { dot: "bg-purple-500", label: "Balance" },
            { dot: "bg-rose-500", label: "Expense" },
            { dot: "bg-emerald-500", label: "Income" },
          ].map((l, i) => (
            <div key={i} className="flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${l.dot}`} />
              <span className="text-xs text-gray-400">{l.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FinanceOverview;