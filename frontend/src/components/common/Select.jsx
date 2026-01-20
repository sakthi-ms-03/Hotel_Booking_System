const Select = ({ label, options = [], error, ...props }) => {
    return (
      <div className="space-y-1">
        {label && (
          <label className="text-sm font-medium text-slate-700">
            {label}
          </label>
        )}
  
        <select
          {...props}
          className={`w-full rounded-lg border px-3 py-2 text-sm bg-white outline-none
            focus:ring-2 focus:ring-indigo-500
            ${error ? "border-red-500" : "border-slate-300"}`}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
  
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  };
  
  export default Select;
  