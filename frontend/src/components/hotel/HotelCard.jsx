import { FaHeart, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const STATIC_BASE_URL = import.meta.env.VITE_STATIC_BASE_URL;

const HotelCard = ({ hotel }) => {
  const navigate = useNavigate();

  const imageUrl = hotel.image
    ? hotel.image.startsWith("http")
      ? hotel.image
      : `${STATIC_BASE_URL}${hotel.image}`
    : "https://images.unsplash.com/photo-1505691938895-1758d7feb511";

  const handleClick = () => {
    navigate(`/hotels/${hotel._id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group cursor-pointer"
    >
      {/* IMAGE */}
      <div className="relative rounded-2xl overflow-hidden">
        <img
          src={imageUrl}
          alt={hotel.title}
          className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* BADGE */}
        <span className="absolute top-3 left-3 bg-white text-xs font-semibold px-3 py-1 rounded-full shadow">
          Guest favourite
        </span>

        {/* HEART */}
        <FaHeart className="absolute top-3 right-3 text-white text-xl drop-shadow" />
      </div>

      {/* DETAILS */}
      <div className="mt-3 space-y-1">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-gray-800">
            {hotel.title}
          </h3>

          <span className="flex items-center gap-1 text-sm">
            <FaStar className="text-black" />
            {hotel.rating} ({hotel.reviews})
          </span>
        </div>

        <p className="text-sm text-gray-500">
          {hotel.subtitle}
        </p>

        <p className="text-sm font-semibold">
          Starting from ₹{(hotel.price || 0).toLocaleString()}
          <span className="font-normal text-gray-600"> / night</span>
        </p>
      </div>
    </div>
  );
};

export default HotelCard;
