import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from './config';
import { GET_FREE_SALE_ANALYTICS } from './constants';
import { PresaleAnalytics } from './types/analytics';

export const useGetPresaleAnalytics = (projectId: number) => {
    return useQuery<PresaleAnalytics>(
        [GET_FREE_SALE_ANALYTICS],
        () => API.get(config)(`/admin/analytics/${projectId}`),
        {
            keepPreviousData: false,
            refetchOnWindowFocus: true,
            retry: false,
        }
    );
};
