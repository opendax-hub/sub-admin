import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from './config';
import { GET_FREE_SALE_LIST } from './constants';
import { PreSaleProject } from './types/pre-sale';

export const useGetPreSaleProjects = () => {
    return useQuery<PreSaleProject[]>(
        [GET_FREE_SALE_LIST],
        () => API.get(config)(`/admin/projects/projects`),
        {
            keepPreviousData: false,
            refetchOnWindowFocus: true,
            retry: false,
        }
    );
};
