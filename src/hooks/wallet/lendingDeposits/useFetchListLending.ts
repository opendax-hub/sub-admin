import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_ALL_LIST_LENDING } from './constants';
import { Lending } from '../types/lending';

export const fetchListLending = async (): Promise<Lending[]> => {
  try {
    return await API.get(config)(`/admin/wallet/lending/list/all`);
  } catch (error) {
    return [];
  }
};

export const useFetchListLending = () => {
  return useQuery(
    [FETCH_ALL_LIST_LENDING],
    () => fetchListLending(),
    {
      keepPreviousData: false,
      retry: 2,
    }
  );
};
