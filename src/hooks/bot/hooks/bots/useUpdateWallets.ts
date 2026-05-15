import { useMutation } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';

export const updateBotWallets = (memberId: string) => {
  return API.put(config)(`/bots-wallet/update-wallets/${memberId}`, {});
};

export const useUpdateBotWallets = () => {
  const mutation = useMutation((memberId: string) => {
    return updateBotWallets(memberId);
  });
  return mutation;
};
