import { API } from 'api';
import { useMutation, useQueryClient } from 'react-query'; // ✅ thêm useQueryClient
import { config } from '../config';
import { CreateEmailQueueDto, EmailQueue } from '../types/email';
import { FETCH_EMAIL_QUEUE_LIST } from '../constants';

export const createEmailQueue = (payload: CreateEmailQueueDto) => {
  return API.post(config)('/email-queue', payload);
};

export const useCreateEmailQueue = () => {
  const queryClient = useQueryClient();

  return useMutation<EmailQueue, unknown, CreateEmailQueueDto>(
    (payload) => createEmailQueue(payload),
    {
      onSuccess: () => {
        queryClient.invalidateQueries(FETCH_EMAIL_QUEUE_LIST);
      },
    }
  );
};
