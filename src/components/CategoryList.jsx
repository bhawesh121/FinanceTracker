import { Layers2, Pencil, TrendingUp, TrendingDown, Tag } from "lucide-react";

const CategoryList = ({ categories, onEditCategory }) => {
  const incomeCategories = categories.filter((c) => c.type === "income");
  const expenseCategories = categories.filter((c) => c.type === "expense");

  const CategoryCard = ({ category }) => (
    <div
      key={category.id}
      className="group relative flex items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:border-purple-200 hover:shadow-md transition-all duration-200"
    >
      {/* Icon */}
      <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-xl bg-gray-50 group-hover:bg-purple-50 transition-colors duration-200 text-2xl">
        {category.icon ? (
          typeof category.icon === "string" && category.icon.startsWith("http") ? (
            <img src={category.icon} alt={category.name} className="h-6 w-6 object-contain" />
          ) : (
            <span>{category.icon}</span>
          )
        ) : (
          <Layers2 size={22} className="text-purple-400" />
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 truncate">{category.name}</p>
        <span
          className={`inline-flex items-center gap-1 mt-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
            category.type === "income"
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-500"
          }`}
        >
          {category.type === "income" ? (
            <TrendingUp size={10} />
          ) : (
            <TrendingDown size={10} />
          )}
          {category.type}
        </span>
      </div>

      {/* Edit button */}
      <button
        onClick={() => onEditCategory(category)}
        className="opacity-0 group-hover:opacity-100 w-8 h-8 flex items-center justify-center rounded-lg bg-purple-50 text-purple-400 hover:bg-purple-600 hover:text-white transition-all duration-200 flex-shrink-0"
      >
        <Pencil size={14} />
      </button>
    </div>
  );

  const SectionBlock = ({ title, items, color, icon }) => (
    <div className="mb-6">
      <div className={`flex items-center gap-2 mb-3`}>
        <span className={`w-6 h-6 rounded-lg flex items-center justify-center ${color}`}>
          {icon}
        </span>
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
          {title}
          <span className="ml-2 text-gray-300 font-semibold">({items.length})</span>
        </p>
      </div>
      {items.length === 0 ? (
        <p className="text-xs text-gray-400 px-1">No {title.toLowerCase()} categories yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {items.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">

      {/* ── Header ── */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center">
          <Tag size={15} className="text-purple-600" />
        </div>
        <div>
          <h4 className="text-base font-bold text-gray-900 tracking-tight">Category Sources</h4>
          <p className="text-xs text-gray-400">{categories.length} categories total</p>
        </div>
      </div>

      {/* ── Empty state ── */}
      {categories.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center mb-4">
            <Layers2 size={24} className="text-purple-300" />
          </div>
          <p className="text-sm font-semibold text-gray-500 mb-1">No categories yet</p>
          <p className="text-xs text-gray-400">Add some categories to get started!</p>
        </div>
      ) : (
        <>
          <SectionBlock
            title="Income"
            items={incomeCategories}
            color="bg-emerald-50"
            icon={<TrendingUp size={13} className="text-emerald-500" />}
          />
          <SectionBlock
            title="Expense"
            items={expenseCategories}
            color="bg-rose-50"
            icon={<TrendingDown size={13} className="text-rose-500" />}
          />
        </>
      )}
    </div>
  );
};

export default CategoryList;