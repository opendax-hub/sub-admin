import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_ALL_EMAIL_CURRENCIES } from './constants';

export const fetchEmailCurrencies = async (): Promise<EmailCurrency[]> => {
  try {
    return await API.get(config)(`/admin/wallet/email-currencies/list`);
  } catch (error) {
    return [];
  }
};

export const useFetchEmailCurrencies = () => {
  return useQuery(
    [FETCH_ALL_EMAIL_CURRENCIES],
    () => fetchEmailCurrencies(),
    {
      keepPreviousData: false,
      retry: 2,
    }
  );
}; 