// src/components/cards/HotelCard.jsx

const HotelCard = ({ hotel }) => {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-md transition overflow-hidden">
      <img
        src={hotel.image}
        alt={hotel.name}
        className="h-44 w-full object-cover"
      />

      <div className="p-4 space-y-2">
        <h4 className="font-semibold text-lg">{hotel.name}</h4>
        <p className="text-sm text-gray-500">{hotel.city}</p>

        <div className="flex justify-between items-center mt-2">
          <span className="font-medium text-indigo-600">
            ₹{hotel.price}/night
          </span>
          <span className="text-sm text-yellow-500">
            ★ {hotel.rating}
          </span>
        </div>

        <button className="mt-3 w-full text-sm bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600">
          View Details
        </button>
      </div>
    </div>
  );
};

export default HotelCard;
