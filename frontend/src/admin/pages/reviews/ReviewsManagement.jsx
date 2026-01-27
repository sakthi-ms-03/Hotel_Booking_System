import { useState } from "react";
import PageHeader from "@/admin/components/common/PageHeader";
import Badge from "@/admin/components/common/Badge";
import TableActions from "@/admin/components/common/TableActions";
import ReviewModeration from "./ReviewModeration";

const MOCK_REVIEWS = [
  {
    _id: "r1",
    user: "Arjun",
    hotel: "Ocean View Resort",
    rating: 4,
    comment: "Great stay and friendly staff!",
    status: "pending",
  },
  {
    _id: "r2",
    user: "Meera",
    hotel: "Rosewood Residency",
    rating: 2,
    comment: "Room was not clean",
    status: "approved",
  },
];

const ReviewsManagement = () => {
  const [activeReview, setActiveReview] = useState(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reviews"
        subtitle="Monitor and manage user reviews"
      />

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-rose-50">
            <tr>
              <th className="px-5 py-3 text-left">User</th>
              <th className="px-5 py-3 text-left">Hotel</th>
              <th className="px-5 py-3 text-left">Rating</th>
              <th className="px-5 py-3 text-left">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {MOCK_REVIEWS.map((review) => (
              <tr
                key={review._id}
                className="border-t hover:bg-rose-50/40 transition"
              >
                <td className="px-5 py-3 font-medium text-slate-900">
                  {review.user}
                </td>
                <td className="px-5 py-3 text-slate-600">
                  {review.hotel}
                </td>
                <td className="px-5 py-3">
                  ⭐ {review.rating}
                </td>
                <td className="px-5 py-3">
                  <Badge
                    label={review.status}
                    variant={
                      review.status === "approved"
                        ? "success"
                        : review.status === "pending"
                        ? "warning"
                        : "danger"
                    }
                  />
                </td>
                <td className="px-5 py-3 text-right">
                  <TableActions
                    onView={() => setActiveReview(review)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODERATION DRAWER */}
      <ReviewModeration
        review={activeReview}
        onClose={() => setActiveReview(null)}
      />
    </div>
  );
};

export default ReviewsManagement;
