export type HistoryAttributes = {
  id: number;
  memberId: number;
  lendingId: number;
  amount: number;
  lockupDate: Date;
  releaseDate: Date;
  status: boolean;
  rewardId: number;
  uid?: string;
  finishAmount: number;
};
export type withdrawsAttributes = {
  id: number;
  memberId: number;
  currencyId: string;
  uid: string;
  amount: number;
  completedAt: Date;
  tid: string;
};

export type PayHistoriesAttributes = {
  id: number;
  lendingId: number;
  createdAt: Date;
  amount: number;
  annualRate: number;
  period: number;
  uid: string;
  currencyId: string;
  preBalance: number;
  tid: string;
  payType: string;
};
