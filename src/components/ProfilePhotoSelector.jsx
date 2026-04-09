import { useRef, useState } from "react";
import { Trash2, Upload, User, Camera } from "lucide-react";

const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleRemoveImage = (e) => {
    e.preventDefault();
    setImage(null);
    setPreviewUrl(null);
  };

  const onChooseFile = (e) => {
    e.preventDefault();
    inputRef.current?.click();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      setImage(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      {!image ? (
        /* ── Empty state: droppable zone ── */
        <button
          onClick={onChooseFile}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          type="button"
          className={`
            group relative flex flex-col items-center justify-center
            w-24 h-24 rounded-2xl border-2 border-dashed
            transition-all duration-200 outline-none
            ${isDragging
              ? "border-purple-400 bg-purple-50 scale-105"
              : "border-gray-200 bg-gray-50 hover:border-purple-300 hover:bg-purple-50/60"
            }
          `}
        >
          {/* Icon */}
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-gray-100 shadow-sm mb-1 transition-transform duration-200 group-hover:scale-110">
            <User size={18} className="text-gray-400 group-hover:text-purple-500 transition-colors" />
          </div>

          {/* Upload badge */}
          <span className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 shadow-md shadow-purple-200">
            <Upload size={12} className="text-white" />
          </span>
        </button>
      ) : (
        /* ── Preview state ── */
        <div className="relative">
          {/* Ring frame */}
          <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-purple-400 to-indigo-400 opacity-40 blur-sm" />

          <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-white shadow-lg">
            <img
              src={previewUrl}
              alt="Profile photo preview"
              className="w-full h-full object-cover"
            />

            {/* Hover overlay with camera icon */}
            <button
              type="button"
              onClick={onChooseFile}
              className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/30 transition-all duration-200 group"
              aria-label="Change photo"
            >
              <Camera size={18} className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
            </button>
          </div>

          {/* Remove badge */}
          <button
            onClick={handleRemoveImage}
            type="button"
            aria-label="Remove photo"
            className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-xl bg-rose-500 shadow-md shadow-rose-200 hover:bg-rose-600 transition-colors duration-200"
          >
            <Trash2 size={12} className="text-white" />
          </button>
        </div>
      )}

      {/* Helper text */}
      <p className="text-xs text-gray-400 text-center">
        {image ? "Hover to change · Click × to remove" : "Click or drop an image"}
      </p>
    </div>
  );
};

export default ProfilePhotoSelector;