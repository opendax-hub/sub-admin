import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import {  LIST_HISTORIES_OF_DAY } from '../constants';
import { APILendingResponse } from '../apiResponse';
import { HistoryAttributes } from './type';

type PeriodHistoriesData = {
  histories: HistoryAttributes[];
  total: number;
  page: number;
  limit: number;
};
export const fetchListHistoryOfDate = async (
startDate: string,
endDate: string,
  status: string ,
  uid: string,
  page: number
) => {
  const result = await apiLending('get')(
    `/histories/all?startDate=${startDate}&endDate=${endDate}&status=${status}&uid=${uid}&page=${page}`
  );
  return result;
};

export const useFetchListHistoryOfDate = (startDate: string,
    endDate: string,
      status: string ,
      uid: string,
      page: number) => {
  return useQuery<APILendingResponse<PeriodHistoriesData>>(
    [LIST_HISTORIES_OF_DAY, startDate, endDate, status, uid, page],
    () => fetchListHistoryOfDate( startDate, endDate, status, uid, page),
    {
      keepPreviousData: true,
    }
  );
};
