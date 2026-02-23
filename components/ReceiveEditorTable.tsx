"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { ReceiveTransaction } from "@/types/receive";

type ReceiveEditorTableProps = {
  initialRows: ReceiveTransaction[];
};

export function ReceiveEditorTable({ initialRows }: ReceiveEditorTableProps) {
  const [rows, setRows] = useState<ReceiveTransaction[]>(initialRows);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  const handleChange = <K extends keyof ReceiveTransaction>(
    id: number,
    key: K,
    value: ReceiveTransaction[K],
  ) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [key]: value } : row)),
    );
  };

  const handleSave = async (row: ReceiveTransaction) => {
    setSavingId(row.id);
    setError(null);

    const { error } = await supabase
      .from("receive_transaction")
      .update({
        amount: row.amount,
        transaction_type: row.transaction_type,
        user_name: row.user_name,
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
    const fields = [row.transaction_type, row.amount, row.user_name]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return fields.includes(q);
  });

  return (
    <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white/80 p-4 shadow-sm/10">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900">
            Edit receive data
          </h2>
          <p className="text-xs text-slate-500">
            View and update records in the{" "}
            <span className="font-mono text-[11px] text-slate-700">
              receive_transaction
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
            placeholder="Search user, sender, receiver..."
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
              <th className="px-3 py-2">Date</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Amount</th>
              <th className="px-3 py-2">User name</th>
              <th className="px-3 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row) => (
              <tr key={row.id} className="border-t border-slate-100">
                <td className="px-3 py-2 align-top text-[11px] text-slate-400">
                  {row.id}
                </td>
                <td className="px-3 py-2 align-top text-[11px] text-slate-500">
                  {new Date(row.date).toLocaleString()}
                </td>
                <td className="px-3 py-2 align-top">
                  <input
                    type="text"
                    value={row.transaction_type ?? ""}
                    onChange={(e) =>
                      handleChange(row.id, "transaction_type", e.target.value)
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
                    type="text"
                    value={row.user_name ?? ""}
                    onChange={(e) =>
                      handleChange(row.id, "user_name", e.target.value)
                    }
                    className="w-32 rounded-xl border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-800 focus:border-indigo-300 focus:outline-none focus:ring-1 focus:ring-indigo-100"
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

