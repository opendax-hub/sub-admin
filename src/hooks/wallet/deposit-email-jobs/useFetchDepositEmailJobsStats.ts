import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_DEPOSIT_EMAIL_JOBS_STATS } from './constants';

export const fetchDepositEmailJobsStats = async (): Promise<DepositEmailJobsStats> => {
  try {
    return await API.get(config)('/admin/wallet/deposit-email-jobs/stats');
  } catch (error) {
    return { total: 0, pending: 0, sent: 0, failed: 0, averageRetryCount: 0 };
  }
};

export const useFetchDepositEmailJobsStats = () => {
  return useQuery(
    [FETCH_DEPOSIT_EMAIL_JOBS_STATS],
    () => fetchDepositEmailJobsStats(),
    {
      keepPreviousData: false,
      retry: 2,
    }
  );
}; 