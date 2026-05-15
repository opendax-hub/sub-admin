import { API } from 'api';
import { useMutation } from 'react-query';
import { config } from '../config';
import type {
    deleteDepositLendingPayload,
} from '../types/lending';

export const deleteDepositLendings = (param: deleteDepositLendingPayload) => {
  return API.delete(config)(
    `/admin/wallet/lending/deposit/${param.id}`
  );
};

export const useDeleteDepositLending = () => {
  return useMutation((param: deleteDepositLendingPayload) =>
    deleteDepositLendings(param)
  );
};
