export interface IPayments {
  id: number;
  listingId: number;
  uid: string;
  memberId: string | null;
  amount: string;
  note: string | null;
  status: 'pending' | 'completed' | 'failed' | null;
  createdAt: Date | null;
}
