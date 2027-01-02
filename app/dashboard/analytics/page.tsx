// import { getDashboardSnapshot } from "@/lib/dashboard-data";
// import { RevenueLineChart } from "@/components/dashboard/RevenueLineChart";
// import { QuarterlyDonut } from "@/components/dashboard/QuarterlyDonut";

export default function AnalyticsPage() {
  // const snapshot = getDashboardSnapshot("last-quarter", "all");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Analytics
        </h1>
       <p className="mt-1 text-sm text-slate-500">
          {/* Multi-series trend comparison and quarterly share breakdown */}
        
        </p>
        
      </div>
             
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          CHARTS
        </h1>
          {/* <RevenueLineChart data={snapshot.monthlySeries} /> */}
        </div>
        <div className="flex items-center justify-center rounded-2xl bg-[#f3f5f8] p-5 lg:col-span-5">
          {/* <QuarterlyDonut data={snapshot.quarterlyMix} /> */}
        </div>
      </div>
    </div>
  );
}
