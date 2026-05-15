import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import { APILendingResponse } from '../apiResponse';
import { PayHistoriesAttributes } from '../histories/type';
import { PAY_HISTORIES } from '../constants';

type PayHistoriesData = {
    payHistories:PayHistoriesAttributes[];
  total: number;
  page: number;
  limit: number;
};
export const fetchPayHistories = async (tid: string,  payType: string, page: number) => {
  const result = await apiLending('get')(`/pay/histories?tid=${tid}&payType=${payType}&page=${page}`);
  return result;
};

export const useFetchPayHistories = (tid: string, payType: string, page: number) => {
  return useQuery<APILendingResponse<PayHistoriesData>>(
    [PAY_HISTORIES, tid, payType, page],
    () => fetchPayHistories(tid, payType, page),
    {
      keepPreviousData: true,
    }
  );
};
