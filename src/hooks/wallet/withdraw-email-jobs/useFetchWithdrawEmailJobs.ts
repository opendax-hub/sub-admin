import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_EMAIL_JOBS } from './constants';

export const fetchWithdrawEmailJobs = async (params?: GetWithdrawEmailJobsDto): Promise<WithdrawEmailJobsResponse> => {
  try {
    const queryParams = new URLSearchParams();
    
    if (params?.member_id) queryParams.append('member_id', params.member_id);
    if (params?.withdraw_currency) queryParams.append('withdraw_currency', params.withdraw_currency);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.offset) queryParams.append('offset', params.offset.toString());
    if (params?.created_from) queryParams.append('created_from', params.created_from);
    if (params?.created_to) queryParams.append('created_to', params.created_to);

    const queryString = queryParams.toString();
    const url = `/admin/wallet/withdraw-email-jobs/list${queryString ? `?${queryString}` : ''}`;
    
    return await API.get(config)(url);
  } catch (error) {
    return { data: [], total: 0, limit: 10, offset: 0 };
  }
};

export const useFetchWithdrawEmailJobs = (params?: GetWithdrawEmailJobsDto) => {
  return useQuery(
    [FETCH_WITHDRAW_EMAIL_JOBS, params],
    () => fetchWithdrawEmailJobs(params),
    {
      keepPreviousData: true,
      retry: 2,
    }
  );
}; 