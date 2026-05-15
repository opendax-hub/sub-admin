import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from 'api';
import { ITask } from '../../model/task';
import { FETCH_ALL_TASK } from '../../constants';

export const fetchAllTask = (): Promise<ITask[]> => {
  return API.get(config)('admin/tasks');
};

export const useFetchAllTask = () => {
  return useQuery<ITask[]>(FETCH_ALL_TASK, fetchAllTask, {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
 
