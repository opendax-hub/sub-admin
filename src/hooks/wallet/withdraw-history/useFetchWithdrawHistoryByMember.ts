import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_WITHDRAW_HISTORY_BY_MEMBER } from './constants';
import { WithdrawHistoryListParams, WithdrawHistoryListResponse } from './types';

export const fetchWithdrawHistoryByMember = async (
  memberId: string,
  params?: Omit<WithdrawHistoryListParams, 'member_id'>
): Promise<WithdrawHistoryListResponse> => {
  try {
    const queryParams = new URLSearchParams();
    
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.withdraw_currency) queryParams.append('withdraw_currency', params.withdraw_currency);
    if (params?.uid) queryParams.append('uid', params.uid);
    if (params?.status) queryParams.append('status', params.status);
    if (params?.start_date) queryParams.append('start_date', params.start_date);
    if (params?.end_date) queryParams.append('end_date', params.end_date);

    const queryString = queryParams.toString();
    const url = `/admin/wallet/withdraw-history/member/${memberId}${queryString ? `?${queryString}` : ''}`;
    
    return await API.get(config)(url);
  } catch (error) {
    console.error('Error fetching withdraw history by member:', error);
    return {
      success: false,
      data: [],
      pagination: {
        total: 0,
        page: 1,
        limit: 20,
        totalPages: 0
      }
    };
  }
};

export const useFetchWithdrawHistoryByMember = (
  memberId: string,
  params?: Omit<WithdrawHistoryListParams, 'member_id'>,
  enabled: boolean = true
) => {
  return useQuery(
    [FETCH_WITHDRAW_HISTORY_BY_MEMBER, memberId, params],
    () => fetchWithdrawHistoryByMember(memberId, params),
    {
      enabled: enabled && !!memberId,
      keepPreviousData: true,
      retry: 2,
      staleTime: 5 * 60 * 1000, // 5 minutes
    }
  );
}; 