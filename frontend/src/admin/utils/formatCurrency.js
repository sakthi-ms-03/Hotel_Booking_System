export const formatCurrency = (value) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return value;
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
};
