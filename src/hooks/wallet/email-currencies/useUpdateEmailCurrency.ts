import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { UPDATE_EMAIL_CURRENCY, FETCH_ALL_EMAIL_CURRENCIES } from './constants';

export const updateEmailCurrency = (body: UpdateEmailCurrencyDto) => {
  return API.put(config)(`/admin/wallet/email-currencies/update`, body);
};

export const useUpdateEmailCurrency = () => {
  const queryClient = useQueryClient();
  return useMutation((body: UpdateEmailCurrencyDto) => updateEmailCurrency(body), {
    onSuccess(data: EmailCurrency[], variables, context) {
      queryClient.invalidateQueries([FETCH_ALL_EMAIL_CURRENCIES]);
    },
  });
}; 