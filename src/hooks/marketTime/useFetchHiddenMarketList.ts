import { useQuery } from 'react-query';
import apiMarketTime from './apiMarketTime';
import { HIDDEN_MARKET_LIST } from './constant';

export interface HiddenMarket {
  marketId: string;
  startTime: string;
}
export type HiddenMarketResponse = {
  data: { hiddenMarkets: HiddenMarket[] };
};

export const fetchHiddenMarketList = async () => {
  const result = await apiMarketTime('get')(`/public/all`);
  return result;
};

export const useFetchHiddenMarketList = () => {
  return useQuery<HiddenMarketResponse>([HIDDEN_MARKET_LIST], () =>
    fetchHiddenMarketList()
  );
};
