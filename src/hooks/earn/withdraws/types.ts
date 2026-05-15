export type WithdrawStatus = 'pending' | 'processed' | 'denied';

export interface IWithdraw {
  date: string;
  uid: string;
  duration: string;
  coin: string;
  amount: number;
  usdt_amount: number;
  icon_url: string;
  status: WithdrawStatus;
  error?: string;
}

export interface IWithdrawsResponse {
  data: IWithdraw[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
