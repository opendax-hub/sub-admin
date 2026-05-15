import { useQuery } from 'react-query';
import { FETCH_UNSTAKE_LIST } from '../constants';
import ApiResponse from '../types/apiResponse';
import apiStake from '../apiStake';
import { unStake } from '../types/unstake';

export const fetchUnStake = async (page: number, uid: string) => {
  return await apiStake('get')(`/unstake/all?uid=${uid}&page=${page}`);
};

export const useFetchUnStake = (page: number, uid: string) => {
  return useQuery<ApiResponse<unStake[]>>(
    [FETCH_UNSTAKE_LIST, uid, page],
    () => fetchUnStake(page, uid),
    {
      // staleTime: 60 * 4 * 1000,
      keepPreviousData: true,
    }
  );
};
