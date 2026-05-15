import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from 'api';
import { ITask } from '../../model/task';
import { FETCH_ALL_TASK } from '../../constants';
export const fetchTaskById = (id: string): Promise<ITask[]> => {
  return API.get(config)(`admin/tasks/${id}`);
};

export const useFetchTaskById = (id: string) => {
  return useQuery<ITask[]>(FETCH_ALL_TASK, () => fetchTaskById(id), {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
