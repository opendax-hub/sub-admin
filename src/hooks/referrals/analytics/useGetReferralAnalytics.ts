import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { GET_REFERRALS_ANALYTICS } from '../constants';
import { IReferralAnalytics } from '../types/analytics';

const get = () => {
  return API.get(config)(`/admin/dashboard`);
};

export const useGetReferralAnalytics = () => {
  return useQuery<IReferralAnalytics>(
    [GET_REFERRALS_ANALYTICS],
    () => get(),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: false,
      refetchInterval: false,
    }
  );
};
