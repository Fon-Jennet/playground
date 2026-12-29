"use client";

import { useState } from "react";
import {
  ChevronDown,
  CircleDollarSign,
  Filter,
  LogIn,
  PieChart as PieChartIcon,
  User,
  X,
} from "lucide-react";
import {
  type FilterMode,
  getDashboardSnapshot,
  type KpiCardItem,
  TIMEFRAME_LABELS,
  type TimeframeKey,
} from "@/lib/dashboard-data";
import { RevenueLineChart } from "@/components/dashboard/RevenueLineChart";
import { QuarterlyDonut } from "@/components/dashboard/QuarterlyDonut";

const FILTER_CYCLE: FilterMode[] = ["all", "paid", "organic"];

const FILTER_LABELS: Record<FilterMode, string> = {
  all: "Filter",
  paid: "Paid",
  organic: "Organic",
};

function KpiIcon({ id }: { id: KpiCardItem["id"] }) {
  switch (id) {
    case "revenue":
      return (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2563eb]">
          <CircleDollarSign className="h-4 w-4" />
        </span>
      );
    case "users":
      return (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white">
          <User className="h-4 w-4" />
        </span>
      );
    case "signups":
      return (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563eb] text-white">
          <LogIn className="h-4 w-4" />
        </span>
      );
    case "conversion":
      return (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-white">
          <PieChartIcon className="h-4 w-4" />
        </span>
      );
  }
}

function KpiCard({ kpi }: { kpi: KpiCardItem }) {
  const isPrimary = kpi.accent === "primary";
  const isBlueValue = kpi.accent === "blue";

  return (
    <div
      className={
        isPrimary
          ? "flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#2b7bff] to-[#195de6] p-5 text-white shadow-sm"
          : "flex flex-col justify-between rounded-2xl bg-[#f3f5f8] p-5 text-slate-900"
      }
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={
            isPrimary
              ? "text-xs font-medium text-blue-100"
              : "text-xs font-medium text-slate-600"
          }
        >
          {kpi.label}
        </span>
        <KpiIcon id={kpi.id} />
      </div>

      <div className="mt-4">
        <p
          className={
            isBlueValue
              ? "text-3xl font-extrabold tracking-tight text-[#2563eb]"
              : "text-3xl font-extrabold tracking-tight"
          }
        >
          {kpi.value}
        </p>
        <p
          className={
            isPrimary
              ? "mt-1.5 text-xs text-blue-100/90"
              : "mt-1.5 text-xs text-slate-500"
          }
        >
          {kpi.delta}
        </p>
      </div>
    </div>
  );
}

export function OverviewClient() {
  const [timeframe, setTimeframe] = useState<TimeframeKey>("this-month");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [paymentOpen, setPaymentOpen] = useState(false);

  const snapshot = getDashboardSnapshot(timeframe, filterMode);

  const cycleFilter = () => {
    setFilterMode((prev: FilterMode) => {
      const idx = FILTER_CYCLE.indexOf(prev);
      return FILTER_CYCLE[(idx + 1) % FILTER_CYCLE.length];
    });
  };

  return (
    <div className="space-y-6">
      {/* Page header + controls */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor your business performance in real-time
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative">
            <select
              aria-label="Select timeframe"
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value as TimeframeKey)}
              className="appearance-none rounded-full bg-[#f1f3f6] py-2 pr-9 pl-4 text-xs font-medium text-slate-700 outline-none ring-1 ring-slate-200 transition hover:bg-slate-200/70"
            >
              {(Object.keys(TIMEFRAME_LABELS) as TimeframeKey[]).map((key) => (
                <option key={key} value={key}>
                  {TIMEFRAME_LABELS[key]}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-600" />
          </div>

          <button
            type="button"
            onClick={cycleFilter}
            aria-pressed={filterMode !== "all"}
            className="flex items-center gap-2 rounded-full bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1d4ed8]"
          >
            <Filter className="h-3.5 w-3.5 fill-current" />
            <span>{FILTER_LABELS[filterMode]}</span>
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <section
        aria-label="Key Performance Indicators"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {snapshot.kpis.map((kpi: KpiCardItem) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </section>

      {/* Charts row */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <RevenueLineChart data={snapshot.monthlySeries} />
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl bg-[#f3f5f8] p-5 sm:flex-row sm:items-center lg:col-span-5">
          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-600">
              Revenue Analytics
            </p>
            <p className="text-3xl font-extrabold tracking-tight text-slate-950">
              {snapshot.revenueAnalyticsTotal}
            </p>
            <button
              type="button"
              onClick={() => setPaymentOpen(true)}
              className="rounded-full bg-[#2563eb] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              Payment
            </button>
          </div>

          <QuarterlyDonut data={snapshot.quarterlyMix} />
        </div>
      </section>

      {/* Payment modal */}
      {paymentOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <h2
                id="payment-modal-title"
                className="text-base font-bold text-slate-950"
              >
                Revenue Analytics Payout
              </h2>
              <button
                type="button"
                onClick={() => setPaymentOpen(false)}
                aria-label="Close payment modal"
                className="rounded-full p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Pending balance for{" "}
              <span className="font-semibold text-slate-800">
                {snapshot.label}
              </span>
              : {snapshot.revenueAnalyticsTotal}.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPaymentOpen(false)}
                className="rounded-full px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setPaymentOpen(false)}
                className="rounded-full bg-[#2563eb] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
              >
                Confirm Payout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
