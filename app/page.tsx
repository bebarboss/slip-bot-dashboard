import { AppsCard } from "@/components/AppsCard";
import { supabase } from "@/lib/supabaseClient";
import type { PaymentTransection } from "@/types/payment";

function parseAmount(amount: string | null): number {
  if (!amount) return 0;
  const cleaned = amount.replace(/[^\d.-]/g, "");
  const value = Number.parseFloat(cleaned);
  return Number.isNaN(value) ? 0 : value;
}

export default async function Home() {
  const today = new Date();
  const todayISO = today.toISOString().slice(0, 10); // YYYY-MM-DD

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(today.getDate() - 6);
  const sevenDaysAgoISO = sevenDaysAgo.toISOString().slice(0, 10);

  const { data } = await supabase
    .from("payment_transection")
    .select("amount,pay_date,user,payment_method")
    .gte("pay_date", sevenDaysAgoISO)
    .lte("pay_date", todayISO);

  const rows = (data ?? []) as PaymentTransection[];

  // Today volume
  const todayVolume = rows
    .filter((row) => row.pay_date === todayISO)
    .reduce((sum, row) => sum + parseAmount(row.amount), 0);

  // Unique users in last 7 days
  const userSet = new Set(
    rows
      .map((row) => row.user)
      .filter((u): u is string => Boolean(u && u.trim())),
  );
  const activePayers7d = userSet.size;

  // Aggregate per day for chart (last 7 days, including days with 0)
  const totalsByDate = new Map<string, number>();
  for (const row of rows) {
    if (!row.pay_date) continue;
    const current = totalsByDate.get(row.pay_date) ?? 0;
    totalsByDate.set(row.pay_date, current + parseAmount(row.amount));
  }

  const chartCategories: string[] = [];
  const chartValues: number[] = [];

  for (let i = 0; i < 7; i++) {
    const d = new Date(sevenDaysAgo);
    d.setDate(sevenDaysAgo.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    chartCategories.push(key.slice(5)); // MM-DD
    chartValues.push(totalsByDate.get(key) ?? 0);
  }

  // Aggregate by payment method
  const totalsByMethod = new Map<string, number>();
  for (const row of rows) {
    if (!row.payment_method) continue;
    const key = row.payment_method;
    const current = totalsByMethod.get(key) ?? 0;
    totalsByMethod.set(key, current + parseAmount(row.amount));
  }

  const methodCategories: string[] = [];
  const methodValues: number[] = [];
  for (const [method, total] of totalsByMethod.entries()) {
    methodCategories.push(method);
    methodValues.push(total);
  }

  // Top users by total amount (limit 5)
  const totalsByUser = new Map<string, number>();
  for (const row of rows) {
    if (!row.user) continue;
    const key = row.user;
    const current = totalsByUser.get(key) ?? 0;
    totalsByUser.set(key, current + parseAmount(row.amount));
  }

  const sortedUsers = Array.from(totalsByUser.entries()).sort(
    (a, b) => b[1] - a[1],
  );
  const topUsers = sortedUsers.slice(0, 5);

  const topUserLabels = topUsers.map(([user]) => user);
  const topUserValues = topUsers.map(([, total]) => total);

  return (
    <div className="flex h-full flex-col gap-6">
      <AppsCard
        todayVolume={todayVolume}
        activePayers7d={activePayers7d}
        chartCategories={chartCategories}
        chartValues={chartValues}
        methodCategories={methodCategories}
        methodValues={methodValues}
        topUserLabels={topUserLabels}
        topUserValues={topUserValues}
      />
    </div>
  );
}

