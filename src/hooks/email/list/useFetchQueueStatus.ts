import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { QueueStatus } from '../model';
import { FETCH_QUEUE_STATUS } from './constant';

export const fetchQueueStatus = () => {
  return API.get(config)('/admin/email-jobs/queue-status');
};

export const useFetchQueueStatus = (options = {}) => {
  return useQuery<QueueStatus>([FETCH_QUEUE_STATUS], () => fetchQueueStatus(), {
    refetchOnWindowFocus: false,
    refetchInterval: 2000,
    retry: 2,
    keepPreviousData: true,
    ...options,
  });
};
