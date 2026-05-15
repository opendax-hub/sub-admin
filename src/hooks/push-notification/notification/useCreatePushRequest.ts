import { API } from 'api';
import { CREATE_PUSH_NOTIFICATION } from '../constants';
import { useMutation } from 'react-query';
import { config } from '../config';

interface ICreatePushRequestBody {
  screen_type: 'announcement';
  detail_id?: string;
}

export const useCreatePushRequest = () => {
  const mutation = useMutation(
    [CREATE_PUSH_NOTIFICATION],
    (body: ICreatePushRequestBody) => {
      return API.post(config)(`/admin/create-push-request`, body);
    }
  );
  return mutation;
};
