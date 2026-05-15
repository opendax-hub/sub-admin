import { useMutation, useQueryClient } from 'react-query';
import { config } from '../../config';
import { API } from 'api';

export const deleteAirdropTasksByAirdropId = async (
  airdropId: string
): Promise<void> => {
  await API.delete(config)(`admin/gifts/airdrop/${airdropId}`);
};

export const useDeleteAirdropTasksByAirdropId = () => {
  return useMutation((airdropId: string) =>
    deleteAirdropTasksByAirdropId(airdropId)
  );
};
