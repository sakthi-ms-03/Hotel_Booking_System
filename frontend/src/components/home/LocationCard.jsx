import { motion } from "framer-motion";
import { FaHeart, FaStar } from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const LocationCard = ({ id, image, title, subtitle, rating = 4.5, isFavorite = true }) => {
  const [wishlisted, setWishlisted] = useState(false);
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      onClick={() => navigate(`/hotels/${id}`)}
      className="
        relative cursor-pointer
        w-[230px]
        rounded-2xl
        overflow-hidden
        bg-white
        shadow-sm
        hover:shadow-lg
        transition
      "
    >
      {/* IMAGE */}
      <div className="relative h-[160px] overflow-hidden rounded-2xl">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
        />

        {/* GUEST FAVOURITE */}
        {isFavorite && (
          <div className="absolute top-2 left-2 bg-white text-xs font-semibold px-2.5 py-1 rounded-full shadow">
            Guest favourite
          </div>
        )}

        {/* WISHLIST */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setWishlisted(!wishlisted);
          }}
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-white/90 shadow"
        >
          <FaHeart
            size={14}
            className={wishlisted ? "text-red-500" : "text-gray-400"}
          />
        </button>
      </div>

      {/* CONTENT */}
      <div className="px-2 pt-3 pb-4">
        <h3 className="text-sm font-semibold text-gray-900 truncate">
          {title}
        </h3>
        <p className="text-xs text-gray-500 mt-0.5 truncate">
          {subtitle}
        </p>

        <div className="absolute bottom-3 right-2 flex items-center gap-1 text-xs font-semibold text-gray-800">
          <FaStar className="text-blue-500" size={12} />
          {rating}
        </div>
      </div>
    </motion.div>
  );
};

export default LocationCard;
