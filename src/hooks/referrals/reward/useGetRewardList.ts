import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { GET_REWARDS } from '../constants';
import { ReferralReward } from '../types/reward';

const get = () => {
  return API.get(config)(`/admin/rewards`);
};

export const useGetReferralRewards = () => {
  return useQuery<ReferralReward[]>(
    [GET_REWARDS],
    () => get(),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: false,
      refetchInterval: false,
    }
  );
};
