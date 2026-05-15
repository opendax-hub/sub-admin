import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { RecipientFilter } from '../model';
import { FETCH_RECIPIENT_FILTERS } from './constant';

/**
 * Fetches all recipient filters from the API
 */
export const fetchRecipientFilters = () => {
  return API.get(config)('/admin/recipient-filters');
};

/**
 * Hook to fetch and manage recipient filters data
 * @param options Additional options to pass to useQuery
 * @returns Query result with recipient filters data
 */
export const useFetchRecipientFilters = (options = {}) => {
  return useQuery<RecipientFilter[]>(
    [FETCH_RECIPIENT_FILTERS],
    () => fetchRecipientFilters(),
    {
      refetchOnWindowFocus: false,
      retry: 2,
      keepPreviousData: true,
      ...options,
    }
  );
};
