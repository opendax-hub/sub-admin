import { useQuery } from 'react-query';
import { MARKET_LIST } from './constants';
import apiMarket from './marketApi';

export interface Market {
  id: string | number;
  name: string;
  base_unit: string;
  quote_unit: string;
}

export const useMarkets = () => {
  return useQuery< Market[]>([MARKET_LIST], () =>
    apiMarket('get')('public/markets?limit=1000')
  );
};
