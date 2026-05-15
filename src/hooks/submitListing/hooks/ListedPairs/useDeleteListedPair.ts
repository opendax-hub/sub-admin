import { useMutation } from 'react-query';
import { API } from '@/api';
import { config } from '../../config';

export const deleteListedPair = (id: string) => {
  return API.delete(config)(`/admin/listing/deleteLisedPair/${id}`);
};

export const useDeleteListedPair = () => {
  const mutation = useMutation(deleteListedPair, {
    retry: 2,
  });
  return mutation;
};
