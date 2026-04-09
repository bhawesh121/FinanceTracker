import { useState } from "react";
import { Smile, X } from "lucide-react";
import EmojiPicker from "emoji-picker-react";

const EmojiPickerPopup = ({ icon, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleEmojiClick = (emoji) => {
    onSelect(emoji?.imageUrl || "");
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {/* ── Trigger button ── */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-purple-50 hover:bg-purple-100 border border-purple-100 hover:border-purple-300 text-purple-600 text-sm font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
      >
        {icon ? (
          <img src={icon} alt="Selected icon" className="w-5 h-5 object-contain" />
        ) : (
          <Smile size={16} />
        )}
        {icon ? "Change Icon" : "Pick Icon"}
      </button>

      {/* ── Picker popup ── */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 z-50">
          {/* Close button */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="absolute -top-2.5 -right-2.5 z-10 w-7 h-7 flex items-center justify-center bg-white border border-gray-200 rounded-full shadow-md hover:bg-rose-50 hover:border-rose-200 hover:text-rose-500 text-gray-400 transition-all duration-200"
          >
            <X size={13} />
          </button>

          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
            <EmojiPicker
              open={isOpen}
              onEmojiClick={handleEmojiClick}
              skinTonesDisabled
              searchPlaceholder="Search emoji…"
              previewConfig={{ showPreview: false }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default EmojiPickerPopup;