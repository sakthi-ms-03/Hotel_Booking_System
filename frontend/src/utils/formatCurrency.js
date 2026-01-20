export const formatCurrency = (
    amount,
    locale = "en-IN",
    currency = "INR"
  ) => {
    if (amount === null || amount === undefined) return "-";
  
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  };
  