import { motion } from "framer-motion";
import { useState } from "react";
import SelectRoomModal from "./SelectRoomModal";

const STATIC_BASE_URL = import.meta.env.VITE_STATIC_BASE_URL;

const RoomCard = ({ room, onRoomSelect }) => {
  const [open, setOpen] = useState(false);

  const imageUrl =
    room.images && room.images.length > 0
      ? `${STATIC_BASE_URL}${room.images[0]}`
      : "/images/room-placeholder.jpg";

  return (
    <>
      {/* ROOM CARD */}
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="
          cursor-pointer
          rounded-xl
          overflow-hidden
          bg-white
          border
          shadow-sm
          hover:shadow-md
          transition
          w-full
        "
      >
        {/* IMAGE */}
        <div className="relative h-[140px] overflow-hidden bg-gray-100">
          <motion.img
            src={imageUrl}
            alt={room.title}
            className="w-full h-full object-cover"
            loading="lazy"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.35 }}
            onError={(e) => {
              e.currentTarget.src = "/images/room-placeholder.jpg";
            }}
          />
        </div>

        {/* CONTENT */}
        <div className="p-3 flex flex-col justify-between h-[140px]">
          <div>
            <h3 className="text-sm font-semibold capitalize text-gray-900 truncate">
              {room.title}
            </h3>

            <p className="text-xs text-gray-600 mt-1 line-clamp-2">
              {room.description || "No description available"}
            </p>
          </div>

          {/* PRICE + ACTION */}
          <div className="flex items-center justify-between mt-3">
            <p className="text-base font-semibold text-gray-900">
              ₹{room.price}
              <span className="text-xs text-gray-500"> / night</span>
            </p>

            <button
              onClick={() => setOpen(true)}
              className="px-3 py-1.5 bg-rose-500 text-white text-xs rounded-md hover:bg-rose-600 transition"
            >
              View Details
            </button>
          </div>
        </div>
      </motion.div>

      {/* MODAL */}
      {open && (
        <SelectRoomModal
          room={room}
          onClose={() => setOpen(false)}
          onSelect={(data) => onRoomSelect(data)}
        />
      )}
    </>
  );
};

export default RoomCard;
