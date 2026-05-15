import { useMutation } from 'react-query';
import { API } from '@/api';
import { config } from '../../config';
import { IListedPair } from '../../models/LisedPair';

export const createListedPair = (listedPair: IListedPair) => {
  return API.post(config)('/admin/listing/createLisedPair', listedPair);
};

export const useCreateListedPair = () => {
  const mutation = useMutation(createListedPair, {
    retry: 2,
  });
  return mutation;
};
