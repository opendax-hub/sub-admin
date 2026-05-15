import { useMutation, useQuery } from 'react-query';
import { config } from '../../config';
import { API } from 'api';

export const deleteAirdropTask = (
  taskId: string
): Promise<{ message: string }> => {
  return API.delete(config)(`admin/tasks/airdrop/${taskId}`);
};

export const useDeleteAirdropTask = () => {
  const mutation = useMutation((taskId: string) =>
    deleteAirdropTask(taskId)
  );
  return mutation;
};
