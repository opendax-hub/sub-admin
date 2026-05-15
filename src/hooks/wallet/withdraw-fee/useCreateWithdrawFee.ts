import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { CreateWithdrawFeePayload } from './types';
import { FETCH_ALL_WITHDRAW_FEES } from './constants';

const createWithdrawFee = (payload: CreateWithdrawFeePayload) => {
  return API.post(config)(`/admin/wallet/withdraw-fee/create`, payload);
};

export const useCreateWithdrawFee = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (payload: CreateWithdrawFeePayload) => createWithdrawFee(payload),
    {
      retry: 2,
      onSuccess: () => {
        // Invalidate and refetch withdraw fees list
        queryClient.invalidateQueries([FETCH_ALL_WITHDRAW_FEES]);
      },
    }
  );
}; 