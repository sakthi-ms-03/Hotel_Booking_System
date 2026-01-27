import { FaEye, FaEdit, FaTrash } from "react-icons/fa";

const ActionButton = ({ icon: Icon, onClick, color }) => (
  <button
    onClick={onClick}
    className={`p-2 rounded-lg transition hover:bg-${color}-50 text-${color}-600`}
  >
    <Icon size={14} />
  </button>
);

const TableActions = ({ onView, onEdit, onDelete }) => {
  return (
    <div className="flex justify-end gap-1">
      {onView && (
        <ActionButton icon={FaEye} onClick={onView} color="rose" />
      )}
      {onEdit && (
        <ActionButton icon={FaEdit} onClick={onEdit} color="indigo" />
      )}
      {onDelete && (
        <ActionButton icon={FaTrash} onClick={onDelete} color="red" />
      )}
    </div>
  );
};

export default TableActions;
