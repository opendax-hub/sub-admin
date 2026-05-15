import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { FETCH_ALL_LIST_DEPOSIT_LENDING } from './constants';
import { createDepositLendingPayload } from '../types/lending';
import { config } from '../config';

const createDepositLending = (payload: createDepositLendingPayload) => {
  return API.post(config)(`/admin/wallet/lending/deposit`, payload);
};

export const useCreateDepositLending = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (payload: createDepositLendingPayload) => createDepositLending(payload),
    {
      onSuccess: () => {
        queryClient.invalidateQueries([FETCH_ALL_LIST_DEPOSIT_LENDING]);
      },
      onError: (error) => {
        console.error('Failed to create deposit lending:', error);
      },
    }
  );
};
