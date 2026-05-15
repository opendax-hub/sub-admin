import { useQuery } from 'react-query';
import apiMarketTime from './apiMarketTime';
import {  MEME_MARKET_LIST } from './constant';

export interface MemeMarket {
  id: string;
  marketId: string;
}
export type MemeMarketResponse = {
  data: MemeMarket[];
};

export const fetchMemeMarketList = async () => {
  const result = await apiMarketTime('get')(`/public/meme`);
  return result;
};

export const useMemeMarketList = () => {
  return useQuery<MemeMarketResponse>([MEME_MARKET_LIST], () =>
    fetchMemeMarketList()
  );
};
