export type WithdrawStatus = 'pending' | 'processed' | 'denied';

export interface IWallet {
  memberId: string
  uid: string
  currencyId: string
  balance: string
  locked: string
  createdAt: string
  updatedAt: string
}

export interface IWalletsResponse {
  data: IWallet[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
