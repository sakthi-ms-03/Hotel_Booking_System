const HotelSkeleton = () => {
    return (
      <div className="flex gap-4 animate-pulse border-b pb-6">
        <div className="w-[300px] h-[200px] bg-gray-200 rounded-xl" />
  
        <div className="flex-1 space-y-4">
          <div className="h-4 w-24 bg-gray-200 rounded" />
          <div className="h-5 w-1/2 bg-gray-200 rounded" />
          <div className="h-4 w-3/4 bg-gray-200 rounded" />
  
          <div className="flex justify-between items-end">
            <div className="h-4 w-20 bg-gray-200 rounded" />
            <div className="h-5 w-24 bg-gray-200 rounded" />
          </div>
        </div>
      </div>
    );
  };
  
  export default HotelSkeleton;
  