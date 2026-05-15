import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import { TODAY_HISTORIES } from '../constants';
import { APILendingResponse } from '../apiResponse';

type TotalHistoriesTodayData = {
  totalHistoriesToday: number;
};
export const fetchHistoriesToday = async (
  today: string,
) => {
  const result = await apiLending('get')(`/histories/today?today=${today}`);
  return result;
};

export const useFetchHistoriesToday = (
    today: string,
) => {
  return useQuery<APILendingResponse<TotalHistoriesTodayData>>(
    [TODAY_HISTORIES,today],
    () => fetchHistoriesToday(today),
    {
      keepPreviousData: true,
    }
  );
};
