import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from './config';
import { GET_FREE_SALE_PROJECT_BY_ID } from './constants';
import { PreSaleProject } from './types/pre-sale';

export const useFetchProjectById = (id: number) => {
    return useQuery<PreSaleProject>(
        [GET_FREE_SALE_PROJECT_BY_ID],
        () => API.get(config)(`/admin/projects/project/${id}`),
        {
            keepPreviousData: false,
            refetchOnWindowFocus: true,
            retry: false,
        }
    );
};
