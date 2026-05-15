import { useMutation, useQuery } from 'react-query';
import { config } from '../../config';
import { API } from 'api';

export const deleteTaskById = (
  taskId: string
): Promise<{ message: string }> => {
  return API.delete(config)(`admin/tasks/${taskId}`);
};

export const useDeleteTaskById = () => {
  return useMutation((taskId: string) => deleteTaskById(taskId), {
    retry: 2,
  });
};
