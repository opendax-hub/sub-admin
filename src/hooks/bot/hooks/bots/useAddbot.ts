import { useMutation } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';

interface AddProps {
  uid: string;
}

export const addBot = (params: AddProps): Promise<{ message: string }> => {
  const { uid } = params;
  return API.post(config)(`bots-info/addbot`, {
    uid: uid,
  });
};

export const useAddBot = () => {
  const mutation = useMutation(
    (body: AddProps) => {
      return addBot(body);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
