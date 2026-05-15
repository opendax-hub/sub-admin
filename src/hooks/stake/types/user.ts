export interface Account {
  id: number;
  uid: string;
  email: string;
  username: string;
  member_id: number;
  currency_id: string;
  balance: number;
  locked: number;
  created_at: Date;
  updated_at: Date;
}
