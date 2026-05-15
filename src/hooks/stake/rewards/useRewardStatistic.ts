import { useQuery } from 'react-query';
import apiStake from '../apiStake';

import { FETCH_REWARD_STATISTIC_DATA } from '../constants';

type RewardStatisticResponse = {
  data: {
    needToPay: number;
    paid: number;
    currency_id: string;
  };
};
export const fetchRewardStatistic = async (reward_id: number) => {
  return await apiStake('get')(`reward/statistic/${reward_id}`);
};

export const useFetchRewardStatistic = (reward_id: number) => {
  return useQuery<RewardStatisticResponse>(
    [FETCH_REWARD_STATISTIC_DATA, reward_id],
    {
      queryFn: () => fetchRewardStatistic(reward_id),
    }
  );
};
