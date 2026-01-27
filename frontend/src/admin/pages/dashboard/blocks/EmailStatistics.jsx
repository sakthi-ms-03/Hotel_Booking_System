import ProgressStatCard from "@/admin/components/cards/ProgressStatCard";

const EmailStatistics = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-sm font-semibold text-slate-900">
        Email Performance
      </h3>
      <p className="text-xs text-slate-500">
        Campaign effectiveness
      </p>

      <ProgressStatCard
        title="Delivered Emails"
        value={92}
        label="92% Delivery Rate"
      />

      <ProgressStatCard
        title="Opened Emails"
        value={61}
        label="61% Open Rate"
      />

      <ProgressStatCard
        title="Clicked Links"
        value={34}
        label="34% CTR"
      />
    </div>
  );
};

export default EmailStatistics;
