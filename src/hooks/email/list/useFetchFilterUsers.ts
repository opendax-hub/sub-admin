import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { PaginatedResult, User, RecipientFilter } from '../model';

export const FETCH_FILTER_USERS = 'FETCH_FILTER_USERS';

export interface FilterUsersResponse {
  filter: RecipientFilter;
  members: PaginatedResult<User>;
}

/**
 * Fetches paginated users by filter ID
 * @param filterId ID of the recipient filter
 * @param page Page number (starts from 1)
 * @param limit Number of items per page
 */
export const fetchFilterUsers = (
  filterId: string | null,
  page: number = 1,
  limit: number = 10
): Promise<FilterUsersResponse | null> => {
  if (!filterId) return Promise.resolve(null);
  
  return API.get(config)(
    `/admin/email-jobs/filter-users?filterId=${filterId}&page=${page}&limit=${limit}`
  );
};

/**
 * Hook to fetch and manage filtered users data
 * @param filterId ID of the recipient filter
 * @param page Page number (starts from 1)
 * @param limit Number of items per page
 * @param options Additional options to pass to useQuery
 * @returns Query result with filtered users data
 */
export const useFetchFilterUsers = (
  filterId: string | null,
  page: number = 1,
  limit: number = 10,
  options = {}
) => {
  return useQuery<FilterUsersResponse | null>(
    [FETCH_FILTER_USERS, filterId, page, limit],
    () => fetchFilterUsers(filterId, page, limit),
    {
      // Only run query if we have a filterId
      enabled: !!filterId,
      keepPreviousData: true,
      refetchOnWindowFocus: false,
      retry: 2,
      ...options,
    }
  );
};
