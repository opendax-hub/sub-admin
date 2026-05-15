import { useQuery } from 'react-query';
import apiStake from '../apiStake';
import { FETCH_STAKE_STATISTIC_DATA } from '../constants';
import { Reward } from '../types/rewards';

export type StakeStatisticResponse = {
  data: {
    rewards: Reward[];
    userOfRewards: Record<string, number[]>;
    needToPay: number;
    paid: number;
    currency: string;
  };
};
export const fetchStakeStatistic = async (stake_id: string) => {
  const result = await apiStake('get')(`stake/statistic/${stake_id}`);
  return result;
};

export const useFetchRewardsStatistic = (stake_id: string) => {
  return useQuery<StakeStatisticResponse>(
    [FETCH_STAKE_STATISTIC_DATA, stake_id],
    () => fetchStakeStatistic(stake_id)
  );
};
