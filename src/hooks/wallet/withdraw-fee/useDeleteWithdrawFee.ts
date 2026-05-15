import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { DeleteWithdrawFeePayload } from './types';
import { FETCH_ALL_WITHDRAW_FEES } from './constants';

const deleteWithdrawFee = (payload: DeleteWithdrawFeePayload) => {
  return API.delete(config)(`/admin/wallet/withdraw-fee/delete`, payload);
};

export const useDeleteWithdrawFee = () => {
  const queryClient = useQueryClient();

  return useMutation(
    (payload: DeleteWithdrawFeePayload) => deleteWithdrawFee(payload),
    {
      retry: 2,
      onSuccess: () => {
        // Invalidate and refetch withdraw fees list
        queryClient.invalidateQueries([FETCH_ALL_WITHDRAW_FEES]);
      },
    }
  );
}; 