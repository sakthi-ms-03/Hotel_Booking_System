import InfoCard from "@/components/cards/InfoCard";
import { FaStar } from "react-icons/fa";

const Reviews = () => {
  return (
    <div className="max-w-xl">
      <InfoCard
        title="Guest Reviews"
        description="Guest reviews and ratings will appear here once bookings are completed."
        icon={FaStar}
      />
    </div>
  );
};

export default Reviews;
