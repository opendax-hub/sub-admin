import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { DepositLending } from '../types/lending';
import { FETCH_ALL_LIST_DEPOSIT_LENDING } from './constants';

export const fetchListDepositLending = async (): Promise<DepositLending[]> => {
  try {
    return await API.get(config)(`/admin/wallet/lending/deposit/all`);
  } catch (error) {
    return [];
  }
};

export const useFetchListDepositLending = () => {
  return useQuery(
    [FETCH_ALL_LIST_DEPOSIT_LENDING],
    () => fetchListDepositLending(),
    {
      keepPreviousData: false,
      retry: 2,
    }
  );
};
