import { useState, useRef } from "react";
import { useOutsideClick } from "@/hooks/useOutsideClick";

const Dropdown = ({ trigger, children }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useOutsideClick(ref, () => setOpen(false));

  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen(!open)}>{trigger}</div>

      {open && (
        <div className="absolute right-0 mt-2 bg-white border rounded-lg shadow-lg z-50">
          {children}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
