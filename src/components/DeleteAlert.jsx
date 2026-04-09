import { useState } from "react";
import { LoaderCircle, TriangleAlert, Trash2 } from "lucide-react";

const DeleteAlert = ({ content, onDelete }) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await onDelete();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">

      {/* ── Warning illustration ── */}
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 flex items-center justify-center mb-4">
          <TriangleAlert size={30} className="text-rose-500" />
        </div>
        <h3 className="text-base font-bold text-gray-900 mb-1">Are you sure?</h3>
        <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
          {content}
        </p>
      </div>

      {/* ── Warning note ── */}
      <div className="flex items-start gap-2 bg-rose-50 border border-rose-100 rounded-xl px-4 py-3 mb-6">
        <TriangleAlert size={14} className="text-rose-400 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-rose-600 font-medium leading-relaxed">
          This action cannot be undone. The record will be permanently removed.
        </p>
      </div>

      {/* ── Action button ── */}
      <button
        onClick={handleDelete}
        disabled={loading}
        type="button"
        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
          loading
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-rose-500 hover:bg-rose-600 text-white shadow-md shadow-rose-200 hover:shadow-rose-300 hover:-translate-y-0.5 active:translate-y-0"
        }`}
      >
        {loading ? (
          <>
            <LoaderCircle size={15} className="animate-spin" />
            Deleting…
          </>
        ) : (
          <>
            <Trash2 size={15} />
            Yes, Delete
          </>
        )}
      </button>
    </div>
  );
};

export default DeleteAlert;