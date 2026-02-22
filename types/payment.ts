export type PaymentTransection = {
  id: number;
  upload_date: string;
  pay_date: string | null;
  payment_method: string | null;
  refid: string;
  amount: string | null;
  sender: string | null;
  receiver: string | null;
  user: string | null;
  user_id: string | null;
  comment: string | null;
};

