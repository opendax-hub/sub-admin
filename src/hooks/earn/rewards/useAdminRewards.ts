import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import {
  GET_REWARDS,
  GET_REWARD_DETAIL,
  GET_REWARDS_ANALYTICS_TOTAL,
  GET_REWARDS_ANALYTICS_TOTAL_RANGE,
  GET_REWARDS_ANALYTICS_CURRENCIES,
} from './constants';
import {
  IRewardsResponse,
  IRewardDetailResponse,
  IRewardsAnalyticsTotalResponse,
  IRewardsAnalyticsTotalRangeResponse,
  IRewardsAnalyticsCurrenciesResponse,
  IGetRewardsParams,
  IGetRewardsAnalyticsTotalParams,
  IGetRewardsAnalyticsTotalRangeParams,
  IGetRewardsAnalyticsCurrenciesParams,
} from './types';

export const useGetRewards = (params: IGetRewardsParams) => {
  const queryParams = new URLSearchParams();
  
  if (params.uid) queryParams.append('uid', params.uid);
  if (params.currency_id) queryParams.append('currency_id', params.currency_id);
  if (params.product_type) queryParams.append('product_type', params.product_type);
  if (params.language) queryParams.append('language', params.language);
  if (params.page) queryParams.append('page', params.page.toString());
  if (params.limit) queryParams.append('limit', params.limit.toString());

  return useQuery<IRewardsResponse>(
    [GET_REWARDS, params],
    () => API.get(config)(`/admin/rewards?${queryParams.toString()}`),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};

export const useGetRewardDetail = (id: string) => {
  return useQuery<IRewardDetailResponse>(
    [GET_REWARD_DETAIL, id],
    () => API.get(config)(`/admin/rewards/${id}`),
    {
      keepPreviousData: false,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};

export const useGetRewardsAnalyticsTotal = (params: IGetRewardsAnalyticsTotalParams) => {
  const queryParams = new URLSearchParams();
  queryParams.append('uid', params.uid);

  return useQuery<IRewardsAnalyticsTotalResponse>(
    [GET_REWARDS_ANALYTICS_TOTAL, params.uid],
    () => API.get(config)(`/admin/rewards/analytics/total?${queryParams.toString()}`),
    {
      keepPreviousData: false,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};

export const useGetRewardsAnalyticsTotalRange = (params: IGetRewardsAnalyticsTotalRangeParams) => {
  const queryParams = new URLSearchParams();
  queryParams.append('uid', params.uid);
  queryParams.append('startDate', params.startDate);
  queryParams.append('endDate', params.endDate);
  if (params.clearCache !== undefined) {
    queryParams.append('clearCache', params.clearCache.toString());
  }

  return useQuery<IRewardsAnalyticsTotalRangeResponse>(
    [GET_REWARDS_ANALYTICS_TOTAL_RANGE, params.uid, params.startDate, params.endDate, params.clearCache],
    () => API.get(config)(`/admin/rewards/analytics/total-range?${queryParams.toString()}`),
    {
      keepPreviousData: false,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};

export const useGetRewardsAnalyticsCurrencies = (params: IGetRewardsAnalyticsCurrenciesParams) => {
  const queryParams = new URLSearchParams();
  queryParams.append('uid', params.uid);

  return useQuery<IRewardsAnalyticsCurrenciesResponse>(
    [GET_REWARDS_ANALYTICS_CURRENCIES, params.uid],
    () => API.get(config)(`/admin/rewards/analytics/currencies?${queryParams.toString()}`),
    {
      keepPreviousData: false,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};
