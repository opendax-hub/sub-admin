import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { EmailQueue } from '../types/email';
import { FETCH_EMAIL_QUEUE_LIST } from '../constants';

export const fetchEmailQueueList = () => {
  return API.get(config)(`/email-queue`);
};

export const useFetchEmailQueueList = () => {
  return useQuery<EmailQueue[]>(
    [FETCH_EMAIL_QUEUE_LIST],
    () => fetchEmailQueueList(),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: true,
      refetchInterval: 3000,
      retry: 2,
    }
  );
};
