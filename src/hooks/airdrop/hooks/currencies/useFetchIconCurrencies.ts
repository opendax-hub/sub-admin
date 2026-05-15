import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from 'api';
import { FETCH_ICON_CURRENCIES } from '../../constants';
import { IICon } from '../../model/icon';

export const fetchIconCurrencies = (): Promise<IICon[]> => {
  return API.get(config)(`admin/airdrop/icon-currencies`);
};

export const useFetchIconCurrencies = () => {
  return useQuery<IICon[]>(FETCH_ICON_CURRENCIES, fetchIconCurrencies, {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
