import { useMutation } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';

interface UpdateActiveProps {
    memberId: string;
    currencyId: string;
    active: boolean;
}

export const updateActive = (params: UpdateActiveProps) => {
  return API.put(config)(`/bots-wallet/update-active`, {
    ...params,
  });
};

export const useUpdateWalletActive = () => {
  const mutation = useMutation(
    (body: UpdateActiveProps) => {
      return updateActive(body);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
