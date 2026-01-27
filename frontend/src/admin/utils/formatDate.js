export const formatDate = (date, options = {}) => {
  if (!date) return "-";

  try {
    const parsedDate = new Date(date);

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      ...options,
    });
  } catch {
    return "-";
  }
};
