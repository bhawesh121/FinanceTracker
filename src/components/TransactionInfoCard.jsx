import { Trash2, TrendingDown, TrendingUp, UtensilsCrossed } from "lucide-react";
import { addThousandsSeparator } from "../util/util.js";

const TransactionInfoCard = ({ icon, title, date, amount, type, hideDeleteBtn, onDelete }) => {
  const isIncome = type === "income";

  return (
    <div className="group relative flex items-center gap-4 px-4 py-3.5 transition-colors duration-150">

      {/* ── Icon ── */}
      <div
        className={`
          relative flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl
          border text-lg transition-transform duration-200 group-hover:scale-105
          ${isIncome
            ? "border-emerald-100 bg-emerald-50"
            : "border-rose-100 bg-rose-50"}
        `}
      >
        {icon ? (
          <img src={icon} alt={title} className="w-5 h-5 object-contain" />
        ) : (
          <UtensilsCrossed
            size={16}
            className={isIncome ? "text-emerald-500" : "text-rose-400"}
          />
        )}
      </div>

      {/* ── Content ── */}
      <div className="flex flex-1 items-center justify-between gap-3 min-w-0">
        {/* Title + date */}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-800">{title}</p>
          <p className="text-xs text-gray-400 mt-0.5">{date}</p>
        </div>

        {/* Amount + delete */}
        <div className="flex flex-shrink-0 items-center gap-2">

          {/* Delete button */}
          {!hideDeleteBtn && (
            <button
              onClick={onDelete}
              aria-label="Delete transaction"
              className="flex h-7 w-7 items-center justify-center rounded-xl text-gray-300 opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-rose-50 hover:text-rose-500"
            >
              <Trash2 size={14} />
            </button>
          )}

          {/* Amount pill */}
          <div
            className={`
              flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold
              ${isIncome
                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                : "bg-rose-50 text-rose-500 border border-rose-100"}
            `}
          >
            <span>
              {isIncome ? "+" : "−"}₹{addThousandsSeparator(amount)}
            </span>
            {isIncome
              ? <TrendingUp size={12} />
              : <TrendingDown size={12} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionInfoCard;