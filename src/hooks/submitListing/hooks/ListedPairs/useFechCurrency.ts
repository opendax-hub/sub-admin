import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';
import { FETCH_CURRENCYS, FETCH_LISTEDPAIR } from '../../constants';
import { ICurrency } from '../../models/icon';

export const fetchCurrencys = (): Promise<ICurrency[]> => {
  return API.get(config)(`/admin/listing/currency`);
};

export const useFetchCurrencys = () => {
  return useQuery<ICurrency[]>(FETCH_CURRENCYS, fetchCurrencys, {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
