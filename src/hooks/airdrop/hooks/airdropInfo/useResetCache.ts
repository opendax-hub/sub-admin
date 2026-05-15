import { API } from '@/api';
import { config } from '../../config';
import { useMutation } from 'react-query';

export const resetCacheAirdrop = (): Promise<{ message: string }> => {
  return API.post(config)(`user/clear-cache`);
};

export const useResetCacheAirdrop = () => {
  const mutation = useMutation(() => {
    return resetCacheAirdrop();
  });
  return mutation;
};
