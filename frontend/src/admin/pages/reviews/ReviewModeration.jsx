import OverlayPanel from "@/admin/pages/dashboard/widgets/OverlayPanel";
import Badge from "@/admin/components/common/Badge";

const ReviewModeration = ({ review, onClose }) => {
  if (!review) return null;

  return (
    <OverlayPanel
      open={!!review}
      title="Review Moderation"
      onClose={onClose}
    >
      <div className="space-y-5">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {review.hotel}
          </h4>
          <p className="text-sm text-slate-500">
            Reviewed by {review.user}
          </p>
        </div>

        <div className="flex gap-2">
          <Badge label={`⭐ ${review.rating}`} variant="info" />
          <Badge
            label={review.status}
            variant={
              review.status === "approved"
                ? "success"
                : "warning"
            }
          />
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
          {review.comment}
        </div>

        {review.status === "pending" && (
          <div className="flex gap-2 pt-2">
            <button className="flex-1 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 transition">
              Approve
            </button>
            <button className="flex-1 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50">
              Reject
            </button>
          </div>
        )}
      </div>
    </OverlayPanel>
  );
};

export default ReviewModeration;
