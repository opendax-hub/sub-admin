import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_DEPOSIT_EMAIL_JOBS } from './constants';

export const fetchDepositEmailJobs = async (params?: GetDepositEmailJobsDto): Promise<DepositEmailJobsResponse> => {
  try {
    const queryParams = new URLSearchParams();
    
    if (params?.member_id) queryParams.append('member_id', params.member_id);
    if (params?.currency_id) queryParams.append('currency_id', params.currency_id);
    if (params?.email_status) queryParams.append('email_status', params.email_status);
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.offset) queryParams.append('offset', params.offset.toString());
    if (params?.created_from) queryParams.append('created_from', params.created_from);
    if (params?.created_to) queryParams.append('created_to', params.created_to);

    const queryString = queryParams.toString();
    const url = `/admin/wallet/deposit-email-jobs/list${queryString ? `?${queryString}` : ''}`;
    
    return await API.get(config)(url);
  } catch (error) {
    return { data: [], total: 0, limit: 10, offset: 0 };
  }
};

export const useFetchDepositEmailJobs = (params?: GetDepositEmailJobsDto) => {
  return useQuery(
    [FETCH_DEPOSIT_EMAIL_JOBS, params],
    () => fetchDepositEmailJobs(params),
    {
      keepPreviousData: true,
      retry: 2,
    }
  );
}; 