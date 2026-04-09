import { useEffect, useState } from "react";
import { prepareIncomeLineChartData } from "../util/util.js";
import CustomLineChart from "./CustomLineChart.jsx";
import { Plus, TrendingUp, Calendar, Banknote } from "lucide-react";

const IncomeOverview = ({ transactions, onAddIncome }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareIncomeLineChartData(transactions);
    setChartData(result);
    return () => {};
  }, [transactions]);

  // Quick stats
  const total = transactions?.reduce((sum, t) => sum + (t.amount || 0), 0) ?? 0;
  const thisMonth = transactions?.filter((t) => {
    const d = new Date(t.date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const monthTotal = thisMonth?.reduce((sum, t) => sum + (t.amount || 0), 0) ?? 0;
  const count = transactions?.length ?? 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

      {/* Decorative blob */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-[0.07]"
        style={{ background: "radial-gradient(circle, #10b981, #059669)" }}
      />

      {/* ── Header ── */}
      <div className="relative flex flex-col gap-5 px-6 pt-6 pb-4 sm:flex-row sm:items-start sm:justify-between">

        {/* Title + description */}
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md shadow-emerald-200">
            <TrendingUp size={18} className="text-white" />
          </div>
          <div>
            <h5 className="text-base font-extrabold tracking-tight text-gray-900">
              Income Overview
            </h5>
            <p className="mt-0.5 text-xs text-gray-400 leading-relaxed max-w-xs">
              Track your earnings over time and analyze your income trends.
            </p>
          </div>
        </div>

        {/* Add button */}
        <button
          onClick={onAddIncome}
          className="group flex flex-shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-200 transition-all duration-200 hover:-translate-y-px hover:shadow-lg hover:shadow-emerald-300"
        >
          <Plus size={14} className="transition-transform duration-200 group-hover:rotate-90" />
          Add Income
        </button>
      </div>

      {/* ── Mini stat strip ── */}
      <div className="mx-6 mb-5 grid grid-cols-3 gap-3">
        {[
          {
            label: "Total Earned",
            value: `₹${total.toLocaleString("en-IN")}`,
            icon: <Banknote size={13} />,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            label: "This Month",
            value: `₹${monthTotal.toLocaleString("en-IN")}`,
            icon: <Calendar size={13} />,
            color: "bg-teal-50 text-teal-600",
          },
          {
            label: "Transactions",
            value: count,
            icon: <TrendingUp size={13} />,
            color: "bg-purple-50 text-purple-600",
          },
        ].map((s, i) => (
          <div
            key={i}
            className="flex flex-col gap-1.5 rounded-2xl border border-gray-100 bg-gray-50/60 px-4 py-3"
          >
            <div className={`flex items-center gap-1 text-xs font-semibold ${s.color} w-fit rounded-full px-2 py-0.5`}>
              {s.icon}
              {s.label}
            </div>
            <p className="text-lg font-extrabold text-gray-900 leading-none">{s.value}</p>
          </div>
        ))}
      </div>

      {/* ── Chart ── */}
      <div className="relative px-2 pb-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white to-transparent z-10" />
        <CustomLineChart data={chartData} />
      </div>

      {/* ── Footer bar ── */}
      <div className="flex items-center justify-between border-t border-gray-50 bg-gray-50/60 px-6 py-3">
        <p className="text-xs text-gray-400">Showing all-time income trends</p>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-xs text-gray-400 font-medium">Income</span>
        </div>
      </div>
    </div>
  );
};

export default IncomeOverview;