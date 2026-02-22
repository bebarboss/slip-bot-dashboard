"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { PaymentTransection } from "@/types/payment";

type DataEditorTableProps = {
  initialRows: PaymentTransection[];
};

export function DataEditorTable({ initialRows }: DataEditorTableProps) {
  const [rows, setRows] = useState<PaymentTransection[]>(initialRows);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  const handleChange = <K extends keyof PaymentTransection>(
    id: number,
    key: K,
    value: PaymentTransection[K],
  ) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [key]: value } : row)),
    );
  };

  const handleSave = async (row: PaymentTransection) => {
    setSavingId(row.id);
    setError(null);

    const { error } = await supabase
      .from("payment_transection")
      .update({
        payment_method: row.payment_method,
        amount: row.amount,
        pay_date: row.pay_date,
        sender: row.sender,
        receiver: row.receiver,
        comment: row.comment,
      })
      .eq("id", row.id);

    if (error) {
      setError(error.message);
    }

    setSavingId(null);
  };

  const filteredRows = rows.filter((row) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    const fields = [
      row.refid,
      row.payment_method,
      row.amount,
      row.user,
      row.user_id,
      row.sender,
      row.receiver,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return fields.includes(q);
  });

  return (
    <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm/10">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-sm font-semibold text-slate-900">
            Edit payment data
          </h1>
          <p className="text-xs text-slate-500">
            View and update records in the{" "}
            <span className="font-mono text-[11px] text-slate-700">
              payment_transection
            </span>{" "}
            table.
          </p>
        </div>
        <div className="relative w-full max-w-xs">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs text-slate-400">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search refid, user, method..."
            className="w-full rounded-2xl border border-slate-200 bg-white py-2 pl-8 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>
      </div>

      {error && (
        <div className="mb-2 rounded-2xl border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600">
          {error}
        </div>
      )}

      <div className="flex-1 overflow-auto rounded-2xl border border-slate-100 bg-slate-50/60">
        <table className="min-w-full text-left text-xs text-slate-600">
          <thead className="sticky top-0 z-10 bg-slate-50 text-[11px] uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-3 py-2">ID</th>
              <th className="px-3 py-2">Payment method</th>
              <th className="px-3 py-2">Amount</th>
              <th className="px-3 py-2">Pay date</th>
              <th className="px-3 py-2">sender</th>
              <th className="px-3 py-2">receiver</th>
              <th className="px-3 py-2">Comment</th>
              <th className="px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row) => (
              <tr key={row.id} className="border-t border-slate-100">
                <td className="px-3 py-2 align-top text-[11px] text-slate-400">
                  {row.id}
                </td>
                <td className="px-3 py-2 align-top">
                  <input
                    type="text"
                    value={row.payment_method ?? ""}
                    onChange={(e) =>
                      handleChange(row.id, "payment_method", e.target.value)
                    }
                    className="w-32 rounded-xl border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800 focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                  />
                </td>
                <td className="px-3 py-2 align-top">
                  <input
                    type="text"
                    value={row.amount ?? ""}
                    onChange={(e) => handleChange(row.id, "amount", e.target.value)}
                    className="w-24 rounded-xl border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800 focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                  />
                </td>
                <td className="px-3 py-2 align-top">
                  <input
                    type="date"
                    value={row.pay_date ?? ""}
                    onChange={(e) => handleChange(row.id, "pay_date", e.target.value)}
                    className="w-28 rounded-xl border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800 focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                  />
                </td>
                <td className="px-3 py-2 align-top">
                  <input
                    type="text"
                    value={row.sender ?? ""}
                    onChange={(e) => handleChange(row.id, "sender", e.target.value)}
                    className="w-32 rounded-xl border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800 focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                  />
                </td>
                <td className="px-3 py-2 align-top">
                  <input
                    type="text"
                    value={row.receiver ?? ""}
                    onChange={(e) => handleChange(row.id, "receiver", e.target.value)}
                    className="w-28 rounded-xl border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800 focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                  />
                </td>
                <td className="px-3 py-2 align-top">
                  <input
                    type="text"
                    value={row.comment ?? ""}
                    onChange={(e) => handleChange(row.id, "comment", e.target.value)}
                    className="w-40 rounded-xl border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800 focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-100"
                  />
                </td>
                <td className="px-3 py-2 align-top text-right">
                  <button
                    onClick={() => handleSave(row)}
                    disabled={savingId === row.id}
                    className="rounded-2xl bg-slate-900 px-3 py-1 text-[11px] font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-slate-400"
                  >
                    {savingId === row.id ? "Saving..." : "Save"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

