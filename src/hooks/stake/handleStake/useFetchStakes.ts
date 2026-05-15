import { useQuery } from 'react-query';
import { FETCH_STAKE_LIST } from '../constants';
import { Stake } from '../types/stake';
import ApiResponse from '../types/apiResponse';
import apiStake from '../apiStake';

export const fetchStake = async (
  search: string,
  page: number,
  status: string
) => {
  const result = await apiStake('get')(
    `/stake/all?stake_id=${search}&status=${status}&page=${page}`
  );
  return result;
};

export const useFetchStake = (
  search: string = '',
  page: number,
  status: string
) => {
  return useQuery<ApiResponse<Stake[]>>(
    [FETCH_STAKE_LIST, search, status, page],
    () => fetchStake(search, page, status),
    {
      // staleTime: 60 * 4 * 1000,
      keepPreviousData: true,
    }
  );
};
