const CardSkeleton = () => {
    return (
      <div className="bg-white rounded-xl border p-5 animate-pulse">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-3 w-24 bg-slate-200 rounded" />
            <div className="h-6 w-32 bg-slate-200 rounded" />
          </div>
  
          <div className="h-10 w-10 bg-slate-200 rounded-lg" />
        </div>
  
        <div className="mt-4 h-3 w-20 bg-slate-200 rounded" />
      </div>
    );
  };
  
  export default CardSkeleton;
  