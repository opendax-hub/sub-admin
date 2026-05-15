import { API } from 'api';
import { GET_INVESTORS } from '../constants';
import { useQuery } from 'react-query';
import { config } from '../config';
import { IInvestor } from '../models';

export const getInvestors = () => {
  return API.get(config)(`/admin/profit/investor/list`);
};

export const useGetInvestors = () => {
  return useQuery<IInvestor[]>([GET_INVESTORS], () => getInvestors(), {
    keepPreviousData: true,
    refetchOnWindowFocus: false,
    retry: false,
    refetchInterval: false,
  });
};
