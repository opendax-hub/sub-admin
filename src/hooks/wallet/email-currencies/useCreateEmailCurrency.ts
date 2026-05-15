import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query';
import { config } from '../config';
import { CREATE_EMAIL_CURRENCY, FETCH_ALL_EMAIL_CURRENCIES } from './constants';

export const createEmailCurrency = (body: CreateEmailCurrencyDto) => {
  return API.post(config)(`/admin/wallet/email-currencies/create`, body);
};

export const useCreateEmailCurrency = () => {
  const queryClient = useQueryClient();
  return useMutation((body: CreateEmailCurrencyDto) => createEmailCurrency(body), {
    onSuccess(data: EmailCurrency[], variables, context) {
      queryClient.invalidateQueries([FETCH_ALL_EMAIL_CURRENCIES]);
    },
  });
}; 