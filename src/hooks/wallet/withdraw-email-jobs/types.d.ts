interface WithdrawEmailJob {
  id: number;
  withdrawHistoryId: string;
  memberId: string;
  withdrawCurrency: string;
  withdrawAmount: string;
  feeAmount: string;
  status: 'pending' | 'sent' | 'failed';
  retryCount: number;
  lastAttemptAt?: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

interface GetWithdrawEmailJobsDto {
  member_id?: string;
  withdraw_currency?: string;
  status?: 'pending' | 'sent' | 'failed';
  limit?: number;
  offset?: number;
  created_from?: string;
  created_to?: string;
}

interface WithdrawEmailJobsResponse {
  data: WithdrawEmailJob[];
  total: number;
  limit: number;
  offset: number;
}

interface WithdrawEmailJobsStats {
  total: number;
  pending: number;
  sent: number;
  failed: number;
  averageRetryCount: number;
} 