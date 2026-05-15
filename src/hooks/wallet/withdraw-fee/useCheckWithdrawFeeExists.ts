import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { CHECK_WITHDRAW_FEE_EXISTS } from './constants';

export interface CheckWithdrawFeeExistsResponse {
  exists: boolean;
  fee?: {
    id: number;
    currencyId: string;
    feeAmount: string;
    feeCurrency: string;
  };
}

export const checkWithdrawFeeExists = async (
  currencyId: string,
  feeCurrency: string
): Promise<CheckWithdrawFeeExistsResponse> => {
  try {
    return await API.get(config)(`/admin/wallet/withdraw-fee/check/${currencyId}/${feeCurrency}`);
  } catch (error) {
    return { exists: false };
  }
};

export const useCheckWithdrawFeeExists = (currencyId: string, feeCurrency: string) => {
  return useQuery(
    [CHECK_WITHDRAW_FEE_EXISTS, currencyId, feeCurrency],
    () => checkWithdrawFeeExists(currencyId, feeCurrency),
    {
      keepPreviousData: false,
      retry: 2,
      enabled: !!currencyId && !!feeCurrency,
    }
  );
}; 