const SidebarSectionTitle = ({ title }) => {
  return (
    <div className="px-5 mt-6 mb-2">
      <div className="flex items-center gap-3">
        <span className="h-px flex-1 bg-slate-700/60" />
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          {title}
        </span>
        <span className="h-px flex-1 bg-slate-700/60" />
      </div>
    </div>
  );
};

export default SidebarSectionTitle;
