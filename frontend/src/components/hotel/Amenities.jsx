import { FaWifi, FaMountain, FaParking, FaUtensils, FaCheck } from "react-icons/fa";

const icons = {
  "Free Wi-Fi": <FaWifi />,
  "Mountain view": <FaMountain />,
  "Free parking": <FaParking />,
  Restaurant: <FaUtensils />,
};

const Amenities = ({ amenities }) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">
        What this place offers
      </h2>

      <div className="grid grid-cols-2 gap-4 text-gray-700">
        {amenities.map((item, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-rose-500">
              {icons[item] || <FaCheck />}
            </span>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Amenities;
