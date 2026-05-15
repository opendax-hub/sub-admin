import { API } from 'api';
import { config } from '../../config';
import { useQuery } from 'react-query';
import { FETCH_HOST_TRANSFER_STATS } from '../../constants';
import { IHostTransferStats } from '../../model/host-stats';

export const getStats = (): Promise<any> => {
  return API.get(config)(`/host/transfer-stats`);
};
export const useGetHostTranferStats = () => {
  return useQuery<IHostTransferStats>(
    [FETCH_HOST_TRANSFER_STATS],
    () => getStats(),
    {
      refetchOnWindowFocus: true,
      retry: 3,
    }
  );
};
