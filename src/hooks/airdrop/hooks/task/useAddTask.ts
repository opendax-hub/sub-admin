import { API } from '@/api';
import { config } from '../../config';
import { useMutation } from 'react-query';
import { IAirdropTag } from '../../model/airdrop';
import { ITask } from '../../model/task';
export const addTask = (
  params: ITask
): Promise<{ message: string }> => {
  return API.post(config)('admin/tasks', params);
};
export const useAddTask = () => {
  return useMutation((body: ITask) => addTask(body), {
    retry: 2,
  });
 
};
