import { useMutation } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';

interface DeleteProps {
  id: string;
}

export const deleteBot = (
  params: DeleteProps
): Promise<{ message: string }> => {
  const { id } = params;
  return API.delete(config)(`bots-info/${id.toString()}`);
};

export const useDeleteBot = () => {
  const mutation = useMutation(
    (body: DeleteProps) => {
      return deleteBot(body);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
