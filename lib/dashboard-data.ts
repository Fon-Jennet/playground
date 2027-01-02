export type TimeframeKey = "this-month" | "last-quarter" | "year-to-date";
export type FilterMode = "all" | "paid" | "organic";

export interface KpiCardItem {
  id: "revenue" | "users" | "signups" | "conversion";
  label: string;
  value: string;
  delta: string;
  accent: "primary" | "dark" | "blue" | "slate";
}

export interface MonthlyPoint {
  month: string;
  seriesA: number;
  seriesB: number;
  seriesC: number;
}

export interface QuarterlySlice {
  name: string;
  share: number;
  color: string;
}

export interface DashboardSnapshot {
  timeframe: TimeframeKey;
  label: string;
  kpis: KpiCardItem[];
  monthlySeries: MonthlyPoint[];
  quarterlyMix: QuarterlySlice[];
  revenueAnalyticsTotal: string;
}

export interface ProjectRow {
  id: string;
  name: string;
  owner: string;
  status: "On Track" | "Review" | "Completed";
  budget: string;
  progress: number;
}

export const TIMEFRAME_LABELS: Record<TimeframeKey, string> = {
  "this-month": "This Month",
  "last-quarter": "Last Quarter",
  "year-to-date": "Year to Date",
};

const BASE_SNAPSHOTS: Record<TimeframeKey, DashboardSnapshot> = {
  "this-month": {
    timeframe: "this-month",
    label: "This Month",
    revenueAnalyticsTotal: "$120",
    kpis: [
      { id: "revenue", label: "Total Revenue", value: "$24,580", delta: "+12% from last month", accent: "primary" },
      { id: "users", label: "Active Users", value: "1,245", delta: "+8% growth", accent: "dark" },
      { id: "signups", label: "New Signups", value: "320", delta: "+5% this week", accent: "blue" },
      { id: "conversion", label: "Conversion Rate", value: "4.8%", delta: "+12% increase", accent: "slate" },
    ],
    monthlySeries: [
      { month: "Jan", seriesA: 0, seriesB: 12, seriesC: 18 },
      { month: "Feb", seriesA: 12, seriesB: 4, seriesC: 30 },
      { month: "Mar", seriesA: 38, seriesB: 20, seriesC: 25 },
      { month: "Apr", seriesA: 30, seriesB: 15, seriesC: 40 },
      { month: "May", seriesA: 32, seriesB: 40, seriesC: 32 },
      { month: "Jun", seriesA: 40, seriesB: 32, seriesC: 25 },
      { month: "Jul", seriesA: 40, seriesB: 40, seriesC: 30 },
    ],
    quarterlyMix: [
      { name: "Q1", share: 13.1, color: "#bfd7ff" },
      { name: "Q2", share: 28.6, color: "#7db2ff" },
      { name: "Q3", share: 28.0, color: "#3b82f6" },
      { name: "Q4", share: 30.3, color: "#0b4fd6" },
    ],
  },
  "last-quarter": {
    timeframe: "last-quarter",
    label: "Last Quarter",
    revenueAnalyticsTotal: "$340",
    kpis: [
      { id: "revenue", label: "Total Revenue", value: "$68,910", delta: "+19% vs prior quarter", accent: "primary" },
      { id: "users", label: "Active Users", value: "3,410", delta: "+14% growth", accent: "dark" },
      { id: "signups", label: "New Signups", value: "915", delta: "+11% vs prior quarter", accent: "blue" },
      { id: "conversion", label: "Conversion Rate", value: "5.4%", delta: "+0.6% increase", accent: "slate" },
    ],
    monthlySeries: [
      { month: "Jan", seriesA: 8, seriesB: 16, seriesC: 22 },
      { month: "Feb", seriesA: 18, seriesB: 12, seriesC: 28 },
      { month: "Mar", seriesA: 34, seriesB: 24, seriesC: 31 },
      { month: "Apr", seriesA: 36, seriesB: 22, seriesC: 38 },
      { month: "May", seriesA: 35, seriesB: 37, seriesC: 34 },
      { month: "Jun", seriesA: 39, seriesB: 35, seriesC: 29 },
      { month: "Jul", seriesA: 40, seriesB: 38, seriesC: 35 },
    ],
    quarterlyMix: [
      { name: "Q1", share: 16.0, color: "#bfd7ff" },
      { name: "Q2", share: 27.0, color: "#7db2ff" },
      { name: "Q3", share: 29.0, color: "#3b82f6" },
      { name: "Q4", share: 28.0, color: "#0b4fd6" },
    ],
  },
  "year-to-date": {
    timeframe: "year-to-date",
    label: "Year to Date",
    revenueAnalyticsTotal: "$1,180",
    kpis: [
      { id: "revenue", label: "Total Revenue", value: "$214,320", delta: "+27% year over year", accent: "primary" },
      { id: "users", label: "Active Users", value: "9,820", delta: "+22% growth", accent: "dark" },
      { id: "signups", label: "New Signups", value: "2,840", delta: "+18% year over year", accent: "blue" },
      { id: "conversion", label: "Conversion Rate", value: "6.1%", delta: "+1.3% increase", accent: "slate" },
    ],
    monthlySeries: [
      { month: "Jan", seriesA: 14, seriesB: 10, seriesC: 20 },
      { month: "Feb", seriesA: 20, seriesB: 18, seriesC: 26 },
      { month: "Mar", seriesA: 29, seriesB: 26, seriesC: 33 },
      { month: "Apr", seriesA: 33, seriesB: 29, seriesC: 36 },
      { month: "May", seriesA: 38, seriesB: 34, seriesC: 35 },
      { month: "Jun", seriesA: 37, seriesB: 39, seriesC: 33 },
      { month: "Jul", seriesA: 40, seriesB: 39, seriesC: 37 },
    ],
    quarterlyMix: [
      { name: "Q1", share: 18.5, color: "#bfd7ff" },
      { name: "Q2", share: 25.5, color: "#7db2ff" },
      { name: "Q3", share: 27.0, color: "#3b82f6" },
      { name: "Q4", share: 29.0, color: "#0b4fd6" },
    ],
  },
};

function parseCurrency(value: string): number {
  return Number(value.replace(/[^0-9.]/g, "")) || 0;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

function formatInteger(value: string, multiplier: number): string {
  const num = Number(value.replace(/[^0-9]/g, "")) || 0;
  return Math.round(num * multiplier).toLocaleString("en-US");
}

export function getDashboardSnapshot(
  timeframe: TimeframeKey,
  filterMode: FilterMode,
): DashboardSnapshot {
  const base = BASE_SNAPSHOTS[timeframe];
  const multiplier =
    filterMode === "all" ? 1 : filterMode === "paid" ? 0.72 : 0.28;

  const kpis = base.kpis.map((kpi): KpiCardItem => {
    if (filterMode === "all" || kpi.id === "conversion") return kpi;
    if (kpi.id === "revenue") {
      return {
        ...kpi,
        value: formatCurrency(parseCurrency(kpi.value) * multiplier),
      };
    }
    return {
      ...kpi,
      value: formatInteger(kpi.value, multiplier),
    };
  });

  return {
    ...base,
    revenueAnalyticsTotal:
      filterMode === "all"
        ? base.revenueAnalyticsTotal
        : formatCurrency(parseCurrency(base.revenueAnalyticsTotal) * multiplier),
    kpis,
    monthlySeries: base.monthlySeries.map((pt) => ({
      month: pt.month,
      seriesA: Math.min(40, Math.round(pt.seriesA * multiplier)),
      seriesB: Math.min(40, Math.round(pt.seriesB * multiplier)),
      seriesC: Math.min(40, Math.round(pt.seriesC * multiplier)),
    })),
  };
}

export const PROJECTS_DATA: ProjectRow[] = [
  {
    id: "PRJ-101",
    name: "Checkout Flow Redesign",
    owner: "Jack Rowe",
    status: "On Track",
    budget: "$14,200",
    progress: 78,
  },
  {
    id: "PRJ-102",
    name: "Mobile Money Webhook Sync",
    owner: "Claire Bennett",
    status: "Review",
    budget: "$8,900",
    progress: 62,
  },
  {
    id: "PRJ-103",
    name: "Q4 Retention Cohort Pack",
    owner: "Liam Patel",
    status: "Completed",
    budget: "$5,400",
    progress: 100,
  },
  
];