import { Download, LoaderCircle, Mail, Banknote, TrendingUp, ArrowUpRight } from "lucide-react";
import TransactionInfoCard from "./TransactionInfoCard.jsx";
import moment from "moment";
import { useState } from "react";

const IncomeList = ({ transactions, onDelete, onDownload, onEmail }) => {
  const [emailLoading, setEmailLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);

  const handleEmail = async () => {
    setEmailLoading(true);
    try { await onEmail(); } finally { setEmailLoading(false); }
  };

  const handleDownload = async () => {
    setDownloadLoading(true);
    try { await onDownload(); } finally { setDownloadLoading(false); }
  };

  const total = transactions?.reduce((sum, t) => sum + (t.amount || 0), 0) ?? 0;
  const count = transactions?.length ?? 0;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

      {/* Decorative blob */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-[0.07]"
        style={{ background: "radial-gradient(circle, #10b981, #059669)" }}
      />

      {/* ── Header ── */}
      <div className="relative flex flex-col gap-4 border-b border-gray-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          {/* Icon badge */}
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 shadow-md shadow-emerald-200">
            <Banknote size={18} className="text-white" />
          </div>
          <div>
            <h5 className="text-base font-extrabold tracking-tight text-gray-900">
              Income Sources
            </h5>
            <p className="text-xs text-gray-400">
              {count} transaction{count !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Total pill + actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Total income pill */}
          <div className="flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-600">
            <TrendingUp size={13} />
            ₹{total.toLocaleString("en-IN")}
          </div>

          {/* Email button */}
          <button
            onClick={handleEmail}
            disabled={emailLoading || downloadLoading}
            className="group flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-gray-600 transition-all duration-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 hover:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {emailLoading ? (
              <>
                <LoaderCircle className="w-3.5 h-3.5 animate-spin" />
                Emailing…
              </>
            ) : (
              <>
                <Mail size={13} className="transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
                Email
              </>
            )}
          </button>

          {/* Download button */}
          <button
            onClick={handleDownload}
            disabled={emailLoading || downloadLoading}
            className="group flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-3.5 py-2 text-xs font-semibold text-white shadow-md shadow-emerald-200 transition-all duration-200 hover:shadow-lg hover:shadow-emerald-300 hover:-translate-y-px disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {downloadLoading ? (
              <>
                <LoaderCircle className="w-3.5 h-3.5 animate-spin" />
                Downloading…
              </>
            ) : (
              <>
                <Download size={13} className="transition-transform duration-200 group-hover:translate-y-px" />
                Download
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── List ── */}
      {count === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-50 text-gray-300">
            <Banknote size={28} />
          </div>
          <p className="text-sm font-semibold text-gray-400">No income recorded yet</p>
          <p className="text-xs text-gray-300">Add your first income source to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 divide-y divide-gray-50 md:grid-cols-2 md:divide-y-0">
          {transactions.map((income, idx) => (
            <div
              key={income.id}
              className={`
                group relative transition-colors duration-150 hover:bg-emerald-50/40
                ${idx % 2 === 0 && idx + 1 < count ? "md:border-r md:border-gray-50" : ""}
              `}
            >
              {/* Left accent bar on hover */}
              <div className="absolute inset-y-0 left-0 w-0.5 scale-y-0 rounded-full bg-gradient-to-b from-emerald-400 to-teal-400 transition-transform duration-200 group-hover:scale-y-100" />
              <TransactionInfoCard
                title={income.name}
                icon={income.icon}
                date={moment(income.date).format("Do MMM YYYY")}
                amount={income.amount}
                type="income"
                onDelete={() => onDelete(income.id)}
              />
            </div>
          ))}
        </div>
      )}

      {/* ── Footer bar ── */}
      {count > 0 && (
        <div className="flex items-center justify-between border-t border-gray-50 bg-gray-50/60 px-6 py-3">
          <p className="text-xs text-gray-400">
            Showing <span className="font-semibold text-gray-600">{count}</span> income source{count !== 1 ? "s" : ""}
          </p>
          <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
            <ArrowUpRight size={12} />
            Total: ₹{total.toLocaleString("en-IN")}
          </div>
        </div>
      )}
    </div>
  );
};

export default IncomeList;