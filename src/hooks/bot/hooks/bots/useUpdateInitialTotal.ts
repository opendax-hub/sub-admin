import { useMutation } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';

interface UpdateIntialTotalProps {
    memberId: string;
    currencyId: string;
    initialTotal: number;
}

export const updateIntialTotal = (params: UpdateIntialTotalProps) => {
  return API.put(config)(`/bots-wallet/update-initial-total`, {
    ...params,
  });
};

export const useUpdateIntialTotal = () => {
  const mutation = useMutation(
    (body: UpdateIntialTotalProps) => {
      return updateIntialTotal(body);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
