import { format } from "date-fns";
import { DATE_FORMAT } from "./constants";

export const formatDate = (date, formatType = DATE_FORMAT) => {
  if (!date) return "-";

  try {
    return format(new Date(date), formatType);
  } catch (error) {
    return "-";
  }
};
