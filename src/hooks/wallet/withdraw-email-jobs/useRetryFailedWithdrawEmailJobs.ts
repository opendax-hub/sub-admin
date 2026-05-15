import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_EMAIL_JOBS, FETCH_WITHDRAW_EMAIL_JOBS_STATS } from './constants';

export const retryFailedWithdrawEmailJobs = async (limit?: number): Promise<{ retried: number }> => {
  const queryParams = new URLSearchParams();
  if (limit) queryParams.append('limit', limit.toString());
  
  const queryString = queryParams.toString();
  const url = `/admin/wallet/withdraw-email-jobs/retry-failed${queryString ? `?${queryString}` : ''}`;
  
  return await API.post(config)(url);
};

export const useRetryFailedWithdrawEmailJobs = () => {
  const queryClient = useQueryClient();

  return useMutation(retryFailedWithdrawEmailJobs, {
    onSuccess: () => {
      queryClient.invalidateQueries([FETCH_WITHDRAW_EMAIL_JOBS]);
      queryClient.invalidateQueries([FETCH_WITHDRAW_EMAIL_JOBS_STATS]);
    },
  });
}; 