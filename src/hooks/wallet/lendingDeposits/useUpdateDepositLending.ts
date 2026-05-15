import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import type { updateDepositLendingPayload } from '../types/lending';
import { FETCH_ALL_LIST_DEPOSIT_LENDING } from './constants';

export const updateDepositLendings = (param: updateDepositLendingPayload) => {
  return API.patch(config)(
    `/admin/wallet/lending/deposit/${param.id}`,
    param.body
  );
};

export const useUpdateDepositLending = () => {
  const queryClient = useQueryClient();
  return useMutation(
    (param: updateDepositLendingPayload) => updateDepositLendings(param),
    {
      onSuccess: () => {
        queryClient.invalidateQueries([FETCH_ALL_LIST_DEPOSIT_LENDING]);
      },
      onError: (error) => {
        console.error('Failed to update deposit lending:', error);
      },
    }
  );
};
