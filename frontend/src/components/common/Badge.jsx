const Badge = ({ label, variant = "default" }) => {
    const variants = {
      default: "bg-slate-100 text-slate-700",
      green: "bg-emerald-100 text-emerald-700",
      red: "bg-red-100 text-red-700",
      yellow: "bg-yellow-100 text-yellow-700",
      blue: "bg-blue-100 text-blue-700",
      purple: "bg-purple-100 text-purple-700",
    };
  
    return (
      <span
        className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${variants[variant]}`}
      >
        {label}
      </span>
    );
  };
  
  export default Badge;
  