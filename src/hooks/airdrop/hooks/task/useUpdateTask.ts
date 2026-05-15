
import { API } from '@/api';
import { config } from '../../config';
import { useMutation } from 'react-query';
import { IAirdrop } from '../../model/airdrop';
import { ITask } from '../../model/task';

export const updateTask = (
  taskId: string,
  updatedTaskData: ITask
): Promise<{ message: string }> => {
 
  return API.put(config)(`admin/tasks/${taskId}`, updatedTaskData);
};

export const useUpdateTask = () => {
  const mutation = useMutation(
    (payload: {taskId: string,
        updatedTaskData: ITask }) => {
      const { taskId,  updatedTaskData } = payload;
      return updateTask(taskId,  updatedTaskData);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
