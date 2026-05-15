import { API } from 'api';
import { useMutation } from 'react-query';
import { config } from './config';
import { ADD_PAYMENT_METHOD, DELETE_PAYMENT_METHOD, UPDATE_PAYMENT_METHOD } from './constants';

interface IAddPaymentMethodBody {
  projectId: number;
  currencyId: string;
}

export const useAddPaymenthod = () => {
  const mutation = useMutation(
    [ADD_PAYMENT_METHOD],
    (body: IAddPaymentMethodBody) => {
      return API.post(config)(`/admin/payment-methods/add`, body);
    }
  );
  return mutation;
};

interface IDeletePaymentMethod {
  methodId: number;
}

export const useDeletePaymentMethod = () => {
  const mutation = useMutation(
    [DELETE_PAYMENT_METHOD],
    (props: IDeletePaymentMethod) => {
      return API.delete(config)(
        `/admin/payment-methods/${props.methodId}`
      );
    }
  );
  return mutation;
};

interface UpdatePaymentMethod {
  methodId: number;
  disabled: number;
}

export const useUpdatePaymentMethod = () => {
  const mutation = useMutation(
    [UPDATE_PAYMENT_METHOD],
    (body: UpdatePaymentMethod) => {
      return API.put(config)(`/admin/payment-methods/update`, body);
    }
  );
  return mutation;
};
