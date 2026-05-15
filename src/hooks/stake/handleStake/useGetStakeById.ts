import { useQuery } from 'react-query';
import { GET_STAKE_BY_ID } from '../constants';
import { Stake } from '../types/stake';
import apiStake from '../apiStake';
import ApiResponse from '../types/apiResponse';

export const getStakeById = async (stake_id: string) => {
  const result = await apiStake('get')(`/stake/${stake_id}`);
  return result;
};

export const useGetStakeById = (stake_id: string) => {
  return useQuery<ApiResponse<Stake>>([GET_STAKE_BY_ID, stake_id], () =>
    getStakeById(stake_id)
  );
};
