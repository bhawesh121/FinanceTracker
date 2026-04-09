import { useEffect, useState } from "react";
import Input from "./Input.jsx";
import EmojiPickerPopup from "./EmojiPickerPopup.jsx";
import { LoaderCircle, Tag, TrendingUp, TrendingDown, CheckCircle2 } from "lucide-react";

const AddCategoryForm = ({ onAddCategory, initialCategoryData, isEditing }) => {
  const [category, setCategory] = useState({
    name: "",
    type: "income",
    icon: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing && initialCategoryData) {
      setCategory(initialCategoryData);
    } else {
      setCategory({ name: "", type: "income", icon: "" });
    }
  }, [isEditing, initialCategoryData]);

  const handleChange = (key, value) => {
    setCategory({ ...category, [key]: value });
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await onAddCategory(category);
    } finally {
      setLoading(false);
    }
  };

  const isIncome = category.type === "income";

  return (
    <div className="p-6">

      {/* ── Header pill ── */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
          <Tag size={15} className="text-purple-600" />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-purple-500">
            {isEditing ? "Edit Category" : "New Category"}
          </p>
          <p className="text-xs text-gray-400">
            {isEditing ? "Update the details below" : "Fill in the details to create a category"}
          </p>
        </div>
      </div>

      {/* ── Emoji picker ── */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-600 mb-2">Category Icon</p>
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-dashed border-purple-200 flex items-center justify-center text-2xl hover:border-purple-400 transition-colors cursor-pointer">
            {category.icon || "😊"}
          </div>
          <EmojiPickerPopup
            icon={category.icon}
            onSelect={(selectedIcon) => handleChange("icon", selectedIcon)}
          />
        </div>
      </div>

      {/* ── Category Type Toggle ── */}
      <div className="mb-5">
        <p className="text-xs font-semibold text-gray-600 mb-2">Category Type</p>
        <div className="grid grid-cols-2 gap-2 p-1 bg-gray-100 rounded-xl">
          {[
            { value: "income", label: "Income", icon: <TrendingUp size={14} />, active: "bg-emerald-500 text-white shadow-md shadow-emerald-200" },
            { value: "expense", label: "Expense", icon: <TrendingDown size={14} />, active: "bg-rose-500 text-white shadow-md shadow-rose-200" },
          ].map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => handleChange("type", opt.value)}
              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
                category.type === opt.value
                  ? opt.active
                  : "text-gray-500 hover:text-gray-700 hover:bg-white/60"
              }`}
            >
              {opt.icon}
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Category Name ── */}
      <div className="mb-6">
        <Input
          value={category.name}
          onChange={({ target }) => handleChange("name", target.value)}
          label="Category Name"
          placeholder="e.g., Freelance, Salary, Groceries"
          type="text"
        />
      </div>

      {/* ── Preview pill ── */}
      {category.name && (
        <div className="mb-5 flex items-center gap-2">
          <p className="text-xs text-gray-400 font-medium">Preview:</p>
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
            isIncome
              ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
              : "bg-rose-50 text-rose-700 border border-rose-100"
          }`}>
            {category.icon && <span>{category.icon}</span>}
            {category.name}
          </span>
        </div>
      )}

      {/* ── Submit button ── */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={loading || !category.name.trim()}
        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
          loading || !category.name.trim()
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-200 hover:shadow-purple-300 hover:-translate-y-0.5 active:translate-y-0"
        }`}
      >
        {loading ? (
          <>
            <LoaderCircle size={15} className="animate-spin" />
            {isEditing ? "Updating…" : "Adding…"}
          </>
        ) : (
          <>
            <CheckCircle2 size={15} />
            {isEditing ? "Update Category" : "Add Category"}
          </>
        )}
      </button>
    </div>
  );
};

export default AddCategoryForm;