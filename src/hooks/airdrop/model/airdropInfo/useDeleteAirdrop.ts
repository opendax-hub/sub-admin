import { API } from 'api';
import { config } from '../../config';
import { useMutation } from 'react-query';

export const deleteAirdrop = (airdropId: string): Promise<void> => {
  return API.delete(config)(`airdrop/${airdropId}`);
};
export const useDeleteAirdrop = () => {
  const mutation = useMutation(
    (airdropId: string) => {
      return deleteAirdrop(airdropId);
    },
    { retry: 2 }
  );

  return mutation;
};
