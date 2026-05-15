import { API } from 'api';
import { CANCEL_PUSH_NOTIFICATION } from '../constants';
import { useMutation } from 'react-query';
import { config } from '../config';

export const useCancelPushRequest = () => {
  const mutation = useMutation([CANCEL_PUSH_NOTIFICATION], (id: number) => {
    return API.put(config)(`/admin/cancel-push-request?id=${id}`);
  });
  return mutation;
};
