import { API } from 'api';
import { config } from '../../config';
import { useQuery } from 'react-query';
import { FETCH_HOST_BALANCE_STATS } from '../../constants';
import { IBalance } from '../../model/host-balance';


export const getStats = (hostId: string): Promise<any> => {
  return API.get(config)(`/host/balance?hostId=${hostId}`);
};

export const useGetHostBalance = (hostId: string) => {
  return useQuery<IBalance[]>(
    [FETCH_HOST_BALANCE_STATS, hostId],
    () => getStats(hostId), 
    {
      refetchOnWindowFocus: true,
      retry: 3,
    }
  );
};
