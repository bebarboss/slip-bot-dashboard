import { supabase } from "@/lib/supabaseClient";
import type { PaymentTransection } from "@/types/payment";
import { DataEditorTable } from "@/components/DataEditorTable";

export default async function EditDataPage() {
  const { data } = await supabase
    .from("payment_transection")
    .select("*")
    .order("upload_date", { ascending: false })
    .limit(100);

  const rows = (data ?? []) as PaymentTransection[];

  return (
    <div className="flex h-full flex-col gap-4">
      <DataEditorTable initialRows={rows} />
    </div>
  );
}

