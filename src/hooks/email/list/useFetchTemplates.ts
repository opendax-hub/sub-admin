import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { EmailTemplate } from '../model';
import { FETCH_TEMPLATES } from './constant';

/**
 * Fetches email templates from the API
 * @returns Promise with template data
 */
export const fetchTemplates = () => {
  return API.get(config)('/admin/templates');
};

/**
 * React Query hook for fetching and caching email templates
 * @param options Optional React Query configuration options
 * @returns Query result with template data, loading state, and error information
 */
export const useFetchTemplates = <T = EmailTemplate[]>(options = {}) => {
  return useQuery<T>([FETCH_TEMPLATES], () => fetchTemplates(), {
    refetchOnWindowFocus: false,
    refetchInterval: 300000, 
    retry: 2,
    keepPreviousData: true,
    ...options,
  });
};
