import { supabase } from "@/lib/supabaseClient";
import type { PaymentTransection } from "@/types/payment";

export async function RecentActivityCard() {
  const { data, error } = await supabase
    .from("payment_transection")
    .select("*")
    .order("upload_date", { ascending: false })
    .limit(20);

  const items = data ?? [];
  const hasItems = !error && items.length > 0;

  return (
    <div className="h-full rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm/10">
      <h2 className="mb-1 text-sm font-semibold text-slate-900">
        Recent Activity
      </h2>
      <p className="mb-4 text-xs text-slate-500">
        Latest payment transactions from your apps.
      </p>

      {!hasItems ? (
        <div className="flex h-40 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 text-center">
          <p className="mb-1 text-xs font-medium text-slate-500">
            Nothing to show yet
          </p>
          <p className="text-[11px] text-slate-400">
            New payment activity will appear here as soon as it is recorded.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => {
            const dateTime =
              item.pay_date || item.pay_time
                ? `${item.pay_date ?? ""}${item.pay_time ? ` ${item.pay_time}` : ""}`
                : new Date(item.upload_date).toLocaleString();

            return (
              <li
                key={item.id}
                className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 px-3 py-2.5"
              >
                {/* image สีเทา */}
                <div className="h-9 w-9 flex-shrink-0 rounded-2xl bg-slate-200" />

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-center justify-between gap-2">
                    {/* payment_method */}
                    <span className="truncate text-xs font-medium text-slate-900">
                      {item.payment_method || "Unknown method"}
                    </span>
                    {/* amount */}
                    <span className="text-xs font-semibold text-slate-900">
                      {item.amount ?? "-"}
                    </span>
                  </div>
                  <div className="mt-0.5 flex items-center justify-between gap-2">
                    {/* user */}
                    <span className="truncate text-[11px] text-slate-500">
                      {item.user || "Unknown user"}
                    </span>
                    {/* pay_date + time (หรือ fallback เป็น upload_date) */}
                    <span className="whitespace-nowrap text-[11px] text-slate-400">
                      {dateTime}
                    </span>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}