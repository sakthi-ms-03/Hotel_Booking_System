import { FaEdit, FaTrash, FaEye } from "react-icons/fa";

const TableActions = ({ onView, onEdit, onDelete }) => {
  return (
    <div className="flex items-center gap-3">
      {onView && (
        <button
          onClick={onView}
          className="text-slate-500 hover:text-indigo-600"
          title="View"
        >
          <FaEye />
        </button>
      )}

      {onEdit && (
        <button
          onClick={onEdit}
          className="text-slate-500 hover:text-emerald-600"
          title="Edit"
        >
          <FaEdit />
        </button>
      )}

      {onDelete && (
        <button
          onClick={onDelete}
          className="text-slate-500 hover:text-red-600"
          title="Delete"
        >
          <FaTrash />
        </button>
      )}
    </div>
  );
};

export default TableActions;
