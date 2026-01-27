import ProgressStatCard from "@/admin/components/cards/ProgressStatCard";

const ProjectStatistics = () => {
  return (
    <div className="space-y-6">
      <h3 className="text-sm font-semibold text-slate-900">
        Platform Completion
      </h3>

      <ProgressStatCard
        title="Host Onboarding Progress"
        value={78}
        label="78% Hosts Completed"
      />

      <ProgressStatCard
        title="Hotel Verification"
        value={64}
        label="64% Approved"
      />
    </div>
  );
};

export default ProjectStatistics;
