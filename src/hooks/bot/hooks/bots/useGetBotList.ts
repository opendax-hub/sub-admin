import { API } from 'api';
import { config } from '../../config';
import { useQuery } from 'react-query';
import { FETCH_BOT_LIST } from '../../constants';
import { IBot } from '../../model/bot';

export const getBotList = (): Promise<any> => {
  return API.get(config)(`/bots-info`);
};
export const useGetBotList = () => {
  return useQuery<IBot[]>([FETCH_BOT_LIST], () => getBotList(), {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
