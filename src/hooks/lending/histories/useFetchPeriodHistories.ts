import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import { APILendingResponse } from '../apiResponse';
import { HistoryAttributes } from './type';
import { REWARD_HISTORIES } from '../constants';

type PeriodHistoriesData = {
  histories: HistoryAttributes[];
  total: number;
  page: number;
  limit: number;
};
export const fetchRewardHistories = async (
  lendingId: string,
  rewardId: number,
  status: string ,
  uid: string,
  page: number
) => {
  const result = await apiLending('get')(
    `/reward/histories?lendingId=${lendingId}&rewardId=${rewardId}&status=${status}&uid=${uid}&page=${page}`
  );
  return result;
};

export const useFetchRewardHistories = (lendingId: string, rewardId: number, status: string, uid: string, page: number) => {
  return useQuery<APILendingResponse<PeriodHistoriesData>>(
    [REWARD_HISTORIES, lendingId, rewardId, status, uid, page],
    () => fetchRewardHistories(lendingId, rewardId, status, uid, page),
    {
      keepPreviousData: true,
    }
  );
};
