const Button = ({
    children,
    variant = "primary",
    size = "md",
    disabled = false,
    ...props
  }) => {
    const variants = {
      primary: "bg-indigo-600 hover:bg-indigo-700 text-white",
      secondary: "bg-slate-100 hover:bg-slate-200 text-slate-800",
      danger: "bg-red-600 hover:bg-red-700 text-white",
      outline: "border border-slate-300 hover:bg-slate-50",
    };
  
    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-sm",
      lg: "px-5 py-2.5 text-base",
    };
  
    return (
      <button
        disabled={disabled}
        className={`rounded-lg font-medium transition
          ${variants[variant]}
          ${sizes[size]}
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        {...props}
      >
        {children}
      </button>
    );
  };
  
  export default Button;
  