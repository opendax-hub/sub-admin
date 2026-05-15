import { useQuery } from 'react-query';
import apiStake from '../apiStake';
import { FETCH_HISTORY_LIST } from '../constants';
import ApiResponse from '../types/apiResponse';
import { historyInfo } from '../types/history';

export const fetchHistory = async (
  reward_id: number,
  uid: string,
  status: string,
  page: number
) => {
  const result = await apiStake('get')(
    `reward/history/${reward_id}?uid=${uid}&status=${status}&page=${page}`
  );
  return result;
};

export const useFetchRewardHistory = (
  reward_id: number,
  uid: string,
  status: string,
  page: number
) => {
  return useQuery<ApiResponse<historyInfo[]>>(
    [FETCH_HISTORY_LIST, reward_id, uid, status, page],
    {
      queryFn: () => fetchHistory(reward_id, uid, status, page),
      // staleTime: 60 * 4 * 1000,
      keepPreviousData: true,
    }
  );
};
