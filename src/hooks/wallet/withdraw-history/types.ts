export enum WithdrawStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

export interface WithdrawHistory {
  id: string;
  peatioWithdrawId: string | null;
  memberId: string;
  uid: string;
  withdrawCurrency: string;
  withdrawCurrencyIcon: string;
  withdrawAmount: string;
  feeAmount: string;
  feeCurrency: string;
  feeCurrencyIcon: string;
  status: WithdrawStatus;
  failureReason: string | null;
  createdAt: string;
  updatedAt: string | null;
}

export interface WithdrawHistoryListParams {
  page?: number;
  limit?: number;
  withdraw_currency?: string;
  member_id?: string;
  uid?: string;
  status?: WithdrawStatus;
  start_date?: string;
  end_date?: string;
}

export interface WithdrawHistoryListResponse {
  success: boolean;
  data: WithdrawHistory[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface WithdrawHistoryStats {
  total: number;
  pending: number;
  processing: number;
  completed: number;
  failed: number;
  cancelled: number;
}

export interface WithdrawHistoryStatsResponse {
  success: boolean;
  data: WithdrawHistoryStats;
}

export interface UpdateWithdrawHistoryPayload {
  id: string;
  status?: WithdrawStatus;
  failure_reason?: string;
  peatio_withdraw_id?: string;
}

export interface UpdateWithdrawHistoryResponse {
  success: boolean;
  data: WithdrawHistory;
  message?: string;
} 