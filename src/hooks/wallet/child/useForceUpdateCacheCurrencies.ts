import { API } from 'api';
import { useMutation } from 'react-query';
import { config } from '../config';

export const forceUpdateCache = () => {
  return API.post(config)('/admin/wallet/relation-currency/force-update-cache');
};
export const useForceUpdateCacheCurrencies = () => {
  return useMutation(() => forceUpdateCache(), {
    retry: 2,
  });
};
