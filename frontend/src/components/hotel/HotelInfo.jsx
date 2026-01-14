import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

const HotelInfo = ({ hotel }) => {
  return (
    <div className="space-y-3">
      <h1 className="text-3xl font-semibold">{hotel.name}</h1>

      <div className="flex items-center gap-4 text-sm text-gray-600">
        <span className="flex items-center gap-1">
          <FaStar className="text-rose-500" />
          {hotel.rating}
        </span>
        <span>{hotel.reviews} reviews</span>
        <span className="flex items-center gap-1">
          <FaMapMarkerAlt />
          {hotel.city}
        </span>
      </div>

      <p className="text-gray-700 max-w-3xl">{hotel.description}</p>

      <p className="text-sm text-gray-500 flex items-center gap-2">
        <FaMapMarkerAlt /> {hotel.address}
      </p>

      <hr className="pt-4" />
    </div>
  );
};

export default HotelInfo;
