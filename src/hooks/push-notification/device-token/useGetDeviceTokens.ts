import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { GET_DEVICE_TOKEN } from '../constants';
import { DeviceToken } from '../types/device-token';

export const useGetDeviceTokens = (emailOrUID: string) => {
  return useQuery<DeviceToken[]>(
    [GET_DEVICE_TOKEN],
    () => {
      return API.get(config)(`/admin/device-token?data=${emailOrUID}`)
    },
    {
      keepPreviousData: true,
      refetchOnWindowFocus: true,
      retry: false,
    }
  );
};
