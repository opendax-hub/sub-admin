import { API } from '@/api';
import { config } from '../../config';
import { useMutation } from 'react-query';

export const deleteAirdrop = (airdropId: string): Promise<void> => {
  return API.delete(config)(`admin/airdrop/${airdropId}`);
};

export const useDeleteAirdrop = () => {
  const mutation = useMutation(
    (airdropId: string) => {
      return deleteAirdrop(airdropId);
    }
  );

  return mutation;
};

