interface DepositEmailJob {
  id: number;
  depositId: string;
  memberId: string;
  currencyId: string;
  amount: string;
  address?: string;
  emailStatus: 'pending' | 'sent' | 'failed';
  retryCount: number;
  lastAttemptAt?: string;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

interface CreateDepositEmailJobDto {
  deposit_id: string;
  member_id: string;
  currency_id: string;
  amount: string;
  address?: string;
  email_status?: 'pending' | 'sent' | 'failed';
  retry_count?: number;
  last_attempt_at?: string;
  error_message?: string;
}

interface UpdateDepositEmailJobDto {
  id: string;
  deposit_id?: string;
  member_id?: string;
  currency_id?: string;
  amount?: string;
  address?: string;
  email_status?: 'pending' | 'sent' | 'failed';
  retry_count?: number;
  last_attempt_at?: string;
  error_message?: string;
}

interface DeleteDepositEmailJobDto {
  id: string;
}

interface GetDepositEmailJobsDto {
  member_id?: string;
  currency_id?: string;
  email_status?: 'pending' | 'sent' | 'failed';
  limit?: number;
  offset?: number;
  created_from?: string;
  created_to?: string;
}

interface DepositEmailJobsResponse {
  data: DepositEmailJob[];
  total: number;
  limit: number;
  offset: number;
}

interface DepositEmailJobsStats {
  total: number;
  pending: number;
  sent: number;
  failed: number;
  averageRetryCount: number;
} 