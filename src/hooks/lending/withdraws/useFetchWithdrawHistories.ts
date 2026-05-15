import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import {WITHDRAW_HISTORIES } from '../constants';
import { APILendingResponse } from '../apiResponse';
import { withdrawsAttributes } from '../histories/type';

type WithdrawHistoriesData = {
  withdraws:withdrawsAttributes[];
  total: number;
  page: number;
  limit: number;
};
export const fetchWithdrawHistories = async (tid: string, page: number) => {
  const result = await apiLending('get')(`/withdraws?tid=${tid}&page=${page}`);
  return result;
};

export const useFetchWithdrawHistories = (tid: string, page: number) => {
  return useQuery<APILendingResponse<WithdrawHistoriesData>>(
    [WITHDRAW_HISTORIES, tid, page],
    () => fetchWithdrawHistories(tid, page),
    {
      keepPreviousData: true,
    }
  );
};
