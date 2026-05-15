import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_EMAIL_JOBS_STATS } from './constants';

export const fetchWithdrawEmailJobsStats = async (): Promise<WithdrawEmailJobsStats> => {
  try {
    return await API.get(config)('/admin/wallet/withdraw-email-jobs/stats');
  } catch (error) {
    return { total: 0, pending: 0, sent: 0, failed: 0, averageRetryCount: 0 };
  }
};

export const useFetchWithdrawEmailJobsStats = () => {
  return useQuery(
    [FETCH_WITHDRAW_EMAIL_JOBS_STATS],
    () => fetchWithdrawEmailJobsStats(),
    {
      keepPreviousData: false,
      retry: 2,
    }
  );
}; 