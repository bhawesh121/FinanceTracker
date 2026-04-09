import { useEffect, useState } from "react";
import EmojiPickerPopup from "./EmojiPickerPopup.jsx";
import Input from "./Input.jsx";
import { LoaderCircle, TrendingUp, CheckCircle2 } from "lucide-react";

const AddIncomeForm = ({ onAddIncome, categories }) => {
  const [income, setIncome] = useState({
    name: "",
    amount: "",
    date: "",
    icon: "",
    categoryId: "",
  });
  const [loading, setLoading] = useState(false);

  const categoryOptions = categories.map((category) => ({
    value: category.id,
    label: category.name,
  }));

  const handleChange = (key, value) => {
    setIncome({ ...income, [key]: value });
  };

  const handleAddIncome = async () => {
    setLoading(true);
    try {
      await onAddIncome(income);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (categories.length > 0 && !income.categoryId) {
      setIncome((prev) => ({ ...prev, categoryId: categories[0].id }));
    }
  }, [categories, income.categoryId]);

  const isValid = income.name?.trim() && income.amount && income.date;

  const selectedCategory = categories?.find(
    (c) => String(c.id) === String(income.categoryId)
  );

  return (
    <div className="p-6">

      {/* ── Header ── */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
          <TrendingUp size={15} className="text-emerald-600" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-600">New Income</p>
          <p className="text-xs text-gray-400">Record a new income entry</p>
        </div>
      </div>

      {/* ── Emoji picker ── */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-600 mb-2">Income Icon</p>
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-dashed border-emerald-200 flex items-center justify-center text-2xl select-none">
            {income.icon || "💰"}
          </div>
          <EmojiPickerPopup
            icon={income.icon}
            onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
          />
        </div>
      </div>

      {/* ── Income Source ── */}
      <div className="mb-4">
        <Input
          value={income.name}
          onChange={({ target }) => handleChange("name", target.value)}
          label="Income Source"
          placeholder="e.g., Salary, Freelance, Bonus"
          type="text"
        />
      </div>

      {/* ── Category ── */}
      <div className="mb-4">
        <Input
          label="Category"
          value={income.categoryId}
          onChange={({ target }) => handleChange("categoryId", target.value)}
          isSelect={true}
          options={categoryOptions}
        />
      </div>

      {/* ── Amount + Date ── */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <Input
          value={income.amount}
          onChange={({ target }) => handleChange("amount", target.value)}
          label="Amount (₹)"
          placeholder="e.g., 500.00"
          type="number"
        />
        <Input
          value={income.date}
          onChange={({ target }) => handleChange("date", target.value)}
          label="Date"
          placeholder=""
          type="date"
        />
      </div>

      {/* ── Live preview ── */}
      {(income.name || income.amount) && (
        <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center gap-3">
          <span className="text-xl">{income.icon || "💰"}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">
              {income.name || "Income source…"}
            </p>
            <p className="text-xs text-gray-400">
              {selectedCategory?.name || "No category"}
              {income.date
                ? ` · ${new Date(income.date).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}`
                : ""}
            </p>
          </div>
          {income.amount && (
            <span className="text-sm font-extrabold text-emerald-600 flex-shrink-0">
              + ₹{Number(income.amount).toLocaleString("en-IN")}
            </span>
          )}
        </div>
      )}

      {/* ── Submit button ── */}
      <button
        type="button"
        onClick={handleAddIncome}
        disabled={loading || !isValid}
        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
          loading || !isValid
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 active:translate-y-0"
        }`}
      >
        {loading ? (
          <>
            <LoaderCircle size={15} className="animate-spin" />
            Adding…
          </>
        ) : (
          <>
            <CheckCircle2 size={15} />
            Add Income
          </>
        )}
      </button>
    </div>
  );
};

export default AddIncomeForm;