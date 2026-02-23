import { PaymentsChart } from "./PaymentsChart";
import { PaymentsByMethodChart } from "./PaymentsByMethodChart";
import { TopUsersDonutChart } from "./TopUsersDonutChart";

type AppsCardProps = {
  todayVolume: number;
  activePayers7d: number;
  chartCategories: string[];
  chartSeries: {
    name: string;
    data: number[];
  }[];
  methodCategories: string[];
  methodValues: number[];
  topUserLabels: string[];
  topUserValues: number[];
};

export function AppsCard({
  todayVolume,
  activePayers7d,
  chartCategories,
  chartSeries,
  methodCategories,
  methodValues,
  topUserLabels,
  topUserValues,
}: AppsCardProps) {
  return (
    <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white/70 p-6 shadow-sm/10">
      {/* Header */}
      <div className="mb-4 flex flex-col gap-2">
        <h1 className="text-lg font-semibold text-slate-900">
          Payments overview
        </h1>
        <p className="text-sm text-slate-500">
          Track recent payment volume and trends across your apps.
        </p>
      </div>

      {/* Graph + summary */}
      <div className="flex flex-1 flex-col gap-4">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              Today&apos;s volume
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              ฿{todayVolume.toLocaleString()}
            </p>
            <p className="mt-0.5 text-[11px] text-emerald-500">
              Today (from Supabase)
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              Active payers
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {activePayers7d.toLocaleString()}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">Unique users (7 days)</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-3">
            <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              Refund rate
            </p>
            <p className="mt-1 text-lg font-semibold text-slate-900">0.7%</p>
            <p className="mt-0.5 text-[11px] text-slate-500">Past 30 days</p>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 via-purple-50/60 to-slate-50 px-4 py-3">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-900">
                Weekly payment volume
              </p>
              <p className="text-[11px] text-slate-500">
                Based on total amount per day (฿)
              </p>
            </div>
            <button className="rounded-full bg-white/70 px-2 py-1 text-[11px] text-slate-500 shadow-sm">
              Last 7 days
            </button>
          </div>
          <PaymentsChart
            className="mt-1"
            categories={chartCategories}
            series={chartSeries}
          />
        </div>

        {/* Additional charts */}
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-100 bg-white px-4 py-3">
            <p className="mb-1 text-xs font-medium text-slate-900">
              Volume by payment method
            </p>
            <p className="mb-2 text-[11px] text-slate-500">
              Last 7 days, grouped by method
            </p>
            <PaymentsByMethodChart
              className="mt-1"
              categories={methodCategories}
              values={methodValues}
            />
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white px-4 py-3">
            <p className="mb-1 text-xs font-medium text-slate-900">
              Top users by volume
            </p>
            <p className="mb-2 text-[11px] text-slate-500">
              Top 5 payers in the last 7 days
            </p>
            <TopUsersDonutChart
              className="mt-1"
              labels={topUserLabels}
              values={topUserValues}
            />
          </div>
        </div>
      </div>
    </div>
  );
}


