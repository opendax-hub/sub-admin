import { useMutation, useQuery } from 'react-query';
import { config } from '../../config';
import { API } from 'api';
import { IAirdropTask } from '../../model/airdrop';

export const addAirdropTask = (
  airdropTask: IAirdropTask
): Promise<{ message: string }> => {
  return API.post(config)(`admin/gifts`, airdropTask);
};

export const useAddAirdropTask = () => {
  const mutation = useMutation(
    (airdropTask: IAirdropTask) => addAirdropTask(airdropTask),
    {
      retry: 2,
    }
  );
  return mutation;
};
