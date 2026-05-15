import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import { LENDING_STATISTIC } from '../constants';
import { APILendingResponse } from '../apiResponse';

type LendingStatisticData = {
  needToPay: number;
  paid: number;
  currencyId: string;
  lendingId: number;
  rewardRegisterInfo: {
    rewardId: number;
    totalAmount: number;
    totalUser: number;
    period: number;
    annualRate: number;
  }[];
};
export const fetchLendingStatistic = async (lendingId: string) => {
  const result = await apiLending('get')(
    `/lending/statistics?lendingId=${lendingId}`
  );
  return result;
};

export const useFetchLendingStatistic = (lendingId: string) => {
  return useQuery<APILendingResponse<LendingStatisticData>>(
    [LENDING_STATISTIC, lendingId],
    () => fetchLendingStatistic(lendingId),
    {
      keepPreviousData: true,
    }
  );
};
