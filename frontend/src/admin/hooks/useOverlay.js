import { useState, useCallback } from "react";

const useOverlay = () => {
  const [open, setOpen] = useState(false);
  const [payload, setPayload] = useState(null);

  const show = useCallback((data = null) => {
    setPayload(data);
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    setOpen(false);
    setPayload(null);
  }, []);

  return {
    open,
    payload,
    show,
    hide,
  };
};

export default useOverlay;
