import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import { LENDING_LIST } from '../constants';
import { APILendingResponse } from '../apiResponse';

export type LendingAttribute = {
  id: number;
  name: string;
  status: string;
  description: string;
  currencyId: string;
  startTime: Date;
  endTime: Date;
  active: boolean;
  refLink: string;
  totalAmount: number;
  capAmount: number;
  minAmount: number;
  capAmountPerUser: number;
};
type LendingListData = {
  lendings: LendingAttribute[];
  total: number;
  page: number;
  limit: number;
};

export const fetchLendingList = async (
) => {
  const result = await apiLending('get')(
    `/lendings?page=1&limit=${1000}`
  );
  return result;
};

export const useFetchLendingList = (
) => {
  return useQuery<APILendingResponse<LendingListData>>(
    [LENDING_LIST],
    () => fetchLendingList(),
    {
      keepPreviousData: true,
    }
  );
};
