import { useState } from "react";
import { Eye, EyeOff, ChevronDown } from "lucide-react";

const Input = ({ label, value, onChange, placeholder, type, isSelect, options }) => {
  const [showPassword, setShowPassword] = useState(false);

  const baseInput = `
    w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-800
    placeholder-gray-400 outline-none
    transition-all duration-200
    focus:border-purple-400 focus:ring-2 focus:ring-purple-100
    hover:border-gray-300
  `;

  return (
    <div className="flex flex-col gap-1.5">
      {/* Label */}
      {label && (
        <label className="text-xs font-semibold text-gray-600 uppercase tracking-widest">
          {label}
        </label>
      )}

      <div className="relative">
        {isSelect ? (
          <>
            <select
              value={value}
              onChange={(e) => onChange(e)}
              className={`${baseInput} appearance-none pr-10 cursor-pointer`}
            >
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {/* Custom chevron */}
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              <ChevronDown size={15} />
            </span>
          </>
        ) : (
          <input
            type={type === "password" ? (showPassword ? "text" : "password") : type}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e)}
            className={`${baseInput} ${type === "password" ? "pr-10" : ""}`}
          />
        )}

        {/* Password toggle */}
        {type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-500 transition-colors duration-200"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <Eye size={16} /> : <EyeOff size={16} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;