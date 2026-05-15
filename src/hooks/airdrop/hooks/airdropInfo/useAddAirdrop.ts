import { API } from '@/api';
import { config } from '../../config';
import { useMutation } from 'react-query';
import { IAirdrop } from '../../model/airdrop';

export const addAirdrop = (params: IAirdrop): Promise<{ message: string }> => {
  return API.post(config)(`admin/airdrop`, params);
};

export const useAddAirdrop = () => {
  const mutation = useMutation(
    (body: IAirdrop) => {
      return addAirdrop(body);
    }
  );
  return mutation;
};
