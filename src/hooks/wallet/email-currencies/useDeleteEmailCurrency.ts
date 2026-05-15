import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { DELETE_EMAIL_CURRENCY, FETCH_ALL_EMAIL_CURRENCIES } from './constants';

export interface DeleteEmailCurrencyParams {
  id: number;
}

export const deleteEmailCurrency = (body: DeleteEmailCurrencyParams) => {
  return API.delete(config)(`/admin/wallet/email-currencies/delete`, body);
};

export const useDeleteEmailCurrency = () => {
  const queryClient = useQueryClient();
  return useMutation(
    (body: DeleteEmailCurrencyParams) => deleteEmailCurrency(body),
    {
      onSuccess(data: EmailCurrency[], variables, context) {
        queryClient.invalidateQueries([FETCH_ALL_EMAIL_CURRENCIES]);
      },
    }
  );
}; 