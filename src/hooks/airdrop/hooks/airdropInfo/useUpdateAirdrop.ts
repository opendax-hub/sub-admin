import { API } from '@/api';
import { config } from '../../config';
import { useMutation } from 'react-query';
import { IAirdrop } from '../../model/airdrop';

export const updateAirdrop = (
  airdropId: string,
  updatedAirdropData: IAirdrop
): Promise<{ message: string }> => {
  return API.put(config)(`admin/airdrop/${airdropId}`, updatedAirdropData);
};

export const useUpdateAirdrop = () => {
  const mutation = useMutation(
    (payload: { airdropId: string; updatedAirdropData: IAirdrop }) => {
      const { airdropId, updatedAirdropData } = payload;
      return updateAirdrop(airdropId, updatedAirdropData);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
