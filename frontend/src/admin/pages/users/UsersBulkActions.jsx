import { blockUser } from "@/services/admin.service";

const UsersBulkActions = ({ users, onClear, onSuccess }) => {
  const handleBlock = async () => {
    await Promise.all(users.map((u) => blockUser(u._id)));
    onSuccess();
    onClear();
  };

  return (
    <div className="flex items-center justify-between rounded-xl bg-rose-50 border border-rose-100 px-4 py-3">
      <span className="text-sm text-rose-700">
        {users.length} users selected
      </span>

      <div className="flex gap-2">
        <button
          onClick={handleBlock}
          className="rounded-lg bg-rose-600 px-3 py-1.5 text-sm text-white hover:bg-rose-700 transition"
        >
          Block
        </button>

        <button className="rounded-lg border px-3 py-1.5 text-sm hover:bg-white">
          Export
        </button>

        <button
          onClick={onClear}
          className="rounded-lg px-3 py-1.5 text-sm text-slate-600 hover:bg-white"
        >
          Clear
        </button>
      </div>
    </div>
  );
};

export default UsersBulkActions;
