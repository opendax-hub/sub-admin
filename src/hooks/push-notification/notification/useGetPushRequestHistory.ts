import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { GET_PUSH_REQUEST_HISTORY } from '../constants';
import { PushRequest } from '../types/push-request';

export const useGetPushRequestHistory = () => {
  return useQuery<PushRequest[]>(
    [GET_PUSH_REQUEST_HISTORY],
    () => API.get(config)(`/admin/push-requests`),
    {
      keepPreviousData: true,
      refetchOnWindowFocus: true,
      retry: false,
      refetchInterval: 3000,
    }
  );
};
