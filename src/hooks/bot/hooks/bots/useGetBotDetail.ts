import { API } from 'api';
import { config } from '../../config';
import { useQuery } from 'react-query';
import { FETCH_BOT_DETAIL } from '../../constants';
import { IBot } from '../../model/bot';

export const getBotDetail = (botId: string) => {
  return API.get(config)(`/bots-wallet?memberId=${botId}`);
};
export const useGetBotDetail = (botId: string) => {
  return useQuery<IBot>([FETCH_BOT_DETAIL], () => getBotDetail(botId), {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
