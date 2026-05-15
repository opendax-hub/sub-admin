import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { UpdateWithdrawFeePayload } from './types';
import { FETCH_ALL_WITHDRAW_FEES, FETCH_WITHDRAW_FEE_BY_ID } from './constants';

const updateWithdrawFee = (payload: UpdateWithdrawFeePayload) => {
  return API.put(config)(`/admin/wallet/withdraw-fee/update`, payload);
};

export const useUpdateWithdrawFee = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (payload: UpdateWithdrawFeePayload) => updateWithdrawFee(payload),
    {
      retry: 2,
      onSuccess: (data, variables) => {
        // Invalidate and refetch withdraw fees list
        queryClient.invalidateQueries([FETCH_ALL_WITHDRAW_FEES]);
        // Invalidate specific withdraw fee by ID
        queryClient.invalidateQueries([FETCH_WITHDRAW_FEE_BY_ID, variables.id]);
      },
    }
  );
}; 