import { supabase } from "@/lib/supabaseClient";
import type { PaymentTransection } from "@/types/payment";
import type { ReceiveTransaction } from "@/types/receive";
import { DataEditorTable } from "@/components/DataEditorTable";
import { ReceiveEditorTable } from "@/components/ReceiveEditorTable";

export default async function EditDataPage() {
  const [{ data: paymentData }, { data: receiveData }] = await Promise.all([
    supabase
      .from("payment_transection")
      .select("*")
      .order("upload_date", { ascending: false })
      .limit(100),
    supabase
      .from("receive_transaction")
      .select("*")
      .order("date", { ascending: false })
      .limit(100),
  ]);

  const paymentRows = (paymentData ?? []) as PaymentTransection[];
  const receiveRows = (receiveData ?? []) as ReceiveTransaction[];

  return (
    <div className="flex h-full flex-col gap-4">
      <DataEditorTable initialRows={paymentRows} />
      <ReceiveEditorTable initialRows={receiveRows} />
    </div>
  );
}

