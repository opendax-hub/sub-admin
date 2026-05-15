import { useMutation, useQuery } from 'react-query';
import { config } from '../../config';
import { API } from 'api';
import { IAirdropTask } from '../../model/airdrop';
export const updateAirdropTask = (
  taskId: string,
  updatedAirdropTaskData: IAirdropTask
): Promise<{ message: string }> => {
  return API.put(config)(`admin/tasks/${taskId}`, updatedAirdropTaskData);
};

export const useUpdateAirdropTask = () => {
  const mutation = useMutation(
    (payload: {
      taskId: string;
      updatedAirdropTaskData: IAirdropTask;
    }) => {
      const { taskId, updatedAirdropTaskData } = payload;
      return updateAirdropTask(taskId, updatedAirdropTaskData);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
