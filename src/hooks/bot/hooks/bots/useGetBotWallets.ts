import { API } from 'api';
import { config } from '../../config';
import { useQuery } from 'react-query';
import { FETCH_BOT_WALLETS } from '../../constants';
import { IBotWalletApiResponse } from '../../model/bot';

export const getBotWallets = () => {
  return API.get(config)(`/bots-wallet/wallets`);
};
export const useGetBotWallets = () => {
  return useQuery<IBotWalletApiResponse>(
    [FETCH_BOT_WALLETS],
    () => getBotWallets(),
    {
      refetchOnWindowFocus: true,
      retry: 3,
    }
  );
};
