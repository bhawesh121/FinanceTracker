import { useState, useEffect } from "react";
import EmojiPickerPopup from "./EmojiPickerPopup.jsx";
import Input from "./Input.jsx";
import { TrendingDown, CheckCircle2 } from "lucide-react";

const AddExpenseForm = ({ onAddExpense, categories }) => {
  const [expense, setExpense] = useState({
    name: "",
    categoryId: "",
    amount: "",
    date: "",
    icon: "",
  });

  useEffect(() => {
    if (categories && categories.length > 0 && !expense.categoryId) {
      setExpense((prev) => ({ ...prev, categoryId: categories[0].id }));
    }
  }, [categories, expense.categoryId]);

  const handleChange = (key, value) => setExpense({ ...expense, [key]: value });

  const categoryOptions = categories.map((cat) => ({
    value: cat.id,
    label: `${cat.name}`,
  }));

  // Find selected category for preview
  const selectedCategory = categories?.find(
    (c) => String(c.id) === String(expense.categoryId)
  );

  return (
    <div className="p-6">

      {/* ── Header ── */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center">
          <TrendingDown size={15} className="text-rose-500" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-rose-500">New Expense</p>
          <p className="text-xs text-gray-400">Track where your money is going</p>
        </div>
      </div>

      {/* ── Emoji picker ── */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-600 mb-2">Expense Icon</p>
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 border-2 border-dashed border-rose-200 flex items-center justify-center text-2xl select-none">
            {expense.icon || "💸"}
          </div>
          <EmojiPickerPopup
            icon={expense.icon}
            onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
          />
        </div>
      </div>

      {/* ── Expense Name ── */}
      <div className="mb-4">
        <Input
          value={expense.name}
          onChange={({ target }) => handleChange("name", target.value)}
          label="Expense Name"
          placeholder="e.g., Electricity, Wifi, Groceries"
          type="text"
        />
      </div>

      {/* ── Category ── */}
      <div className="mb-4">
        <Input
          label="Category"
          value={expense.categoryId}
          onChange={({ target }) => handleChange("categoryId", target.value)}
          isSelect={true}
          options={categoryOptions}
        />
      </div>

      {/* ── Amount + Date ── */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <Input
          value={expense.amount}
          onChange={({ target }) => handleChange("amount", target.value)}
          label="Amount (₹)"
          placeholder="e.g., 150.00"
          type="number"
        />
        <Input
          value={expense.date}
          onChange={({ target }) => handleChange("date", target.value)}
          label="Date"
          placeholder=""
          type="date"
        />
      </div>

      {/* ── Live preview ── */}
      {(expense.name || expense.amount) && (
        <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-100 flex items-center gap-3">
          <span className="text-xl">{expense.icon || "💸"}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-800 truncate">
              {expense.name || "Expense name…"}
            </p>
            <p className="text-xs text-gray-400">
              {selectedCategory?.name || "No category"}
              {expense.date
                ? ` · ${new Date(expense.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}`
                : ""}
            </p>
          </div>
          {expense.amount && (
            <span className="text-sm font-extrabold text-rose-600 flex-shrink-0">
              − ₹{Number(expense.amount).toLocaleString("en-IN")}
            </span>
          )}
        </div>
      )}

      {/* ── Submit button ── */}
      <div className="flex justify-end mt-2">
        <button
          type="button"
          onClick={() => onAddExpense(expense)}
          className="inline-flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-md shadow-rose-200 hover:shadow-rose-300 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
          <CheckCircle2 size={15} />
          Add Expense
        </button>
      </div>
    </div>
  );
};

export default AddExpenseForm;