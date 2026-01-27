import { formatCurrency } from "./formatCurrency";

export const mapRevenueMetrics = (stats) => ({
  totalRevenue: formatCurrency(stats.totalRevenue),
  growth: `${stats.growth}%`,
});

export const mapBookingStats = (stats) => ({
  totalBookings: stats.count,
  cancellationRate: `${stats.cancellationRate}%`,
});

export const mapChartData = (data, labelKey, valueKey) =>
  data.map((item) => ({
    label: item[labelKey],
    value: item[valueKey],
  }));
