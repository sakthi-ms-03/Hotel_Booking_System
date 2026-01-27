const InfoCard = ({ title, description, icon: Icon }) => {
  return (
    <div
      className="
        relative overflow-hidden
        rounded-2xl
        bg-gradient-to-br from-purple-50 via-pink-50 to-white
        p-5
        shadow-[0_10px_25px_rgba(124,58,237,0.15)]
      "
    >
      <div className="flex items-start gap-4">
        {Icon && (
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center shadow-md">
            <Icon size={18} />
          </div>
        )}

        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            {title}
          </h4>
          <p className="mt-1 text-sm text-slate-600">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default InfoCard;
