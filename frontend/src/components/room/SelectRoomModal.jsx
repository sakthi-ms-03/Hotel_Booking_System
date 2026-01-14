import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import RoomGallery from "./RoomGallery";

const SelectRoomModal = ({ room, onClose, onSelect }) => {
  const [selectedRoomNumbers, setSelectedRoomNumbers] = useState([]);

  const toggleRoomNumber = (number) => {
    setSelectedRoomNumbers((prev) =>
      prev.includes(number)
        ? prev.filter((n) => n !== number)
        : [...prev, number]
    );
  };

  const isRoomAvailable = (roomNum) =>
    !roomNum.unavailableDates || roomNum.unavailableDates.length === 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
      <div className="bg-white rounded-xl w-full max-w-2xl overflow-hidden relative shadow-xl">
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          <FaTimes size={18} />
        </button>

        {/* IMAGE GALLERY */}
        <div className="p-4 pb-0">
          <RoomGallery images={room.images} />
        </div>

        {/* CONTENT */}
        <div className="p-6 pt-4 space-y-4">
          {/* TITLE */}
          <div>
            <h2 className="text-xl font-semibold capitalize">
              {room.title}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {room.description || "No description available"}
            </p>
          </div>

          {/* SINGLE ROW DETAILS */}
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Max Guests</p>
              <p className="font-medium">{room.maxPeople}</p>
            </div>
            <div>
              <p className="text-gray-500">Total Rooms</p>
              <p className="font-medium">
                {room.roomNumbers?.length || 0}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Price</p>
              <p className="font-medium">₹{room.price} / night</p>
            </div>
          </div>

          {/* ROOM NUMBERS ROW */}
          {room.roomNumbers?.length > 0 && (
            <div>
              <p className="text-sm font-semibold mb-2">
                Select Room Numbers
              </p>
              <div className="flex flex-wrap gap-2">
                {room.roomNumbers.map((r, i) => {
                  const available = isRoomAvailable(r);
                  const selected = selectedRoomNumbers.includes(r.number);

                  return (
                    <button
                      key={i}
                      disabled={!available}
                      onClick={() => toggleRoomNumber(r.number)}
                      className={`px-4 py-1.5 rounded-lg text-sm border transition
                        ${
                          !available
                            ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                            : selected
                            ? "bg-rose-500 text-white border-rose-500"
                            : "bg-white hover:bg-gray-100"
                        }`}
                    >
                      {r.number}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-gray-500 mt-2">
                Greyed rooms are unavailable
              </p>
            </div>
          )}

          {/* FOOTER */}
          <div className="flex justify-between items-center pt-3 border-t">
            <p className="text-lg font-semibold">
              ₹{room.price}
              <span className="text-sm text-gray-500"> / night</span>
            </p>

            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="px-5 py-2 border rounded-lg hover:bg-gray-100"
              >
                Close
              </button>

              <button
                disabled={selectedRoomNumbers.length === 0}
                onClick={() => {
                  onSelect({
                    ...room,
                    selectedRoomNumbers,
                  });
                  onClose();
                }}
                className={`px-6 py-2 rounded-lg text-white font-medium
                  ${
                    selectedRoomNumbers.length > 0
                      ? "bg-rose-500 hover:bg-rose-600"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
              >
                Select Room
              </button>
            </div>
          </div>

          {selectedRoomNumbers.length === 0 && (
            <p className="text-xs text-red-500">
              Please select at least one available room number
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SelectRoomModal;
