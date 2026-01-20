const Input = ({ label, error, ...props }) => {
    return (
      <div className="space-y-1">
        {label && (
          <label className="text-sm font-medium text-slate-700">
            {label}
          </label>
        )}
  
        <input
          {...props}
          className={`w-full rounded-lg border px-3 py-2 text-sm outline-none
            focus:ring-2 focus:ring-indigo-500
            ${error ? "border-red-500" : "border-slate-300"}`}
        />
  
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  };
  
  export default Input;
  