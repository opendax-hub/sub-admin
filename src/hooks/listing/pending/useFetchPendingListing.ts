import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { IListingSubmition } from '../models';
import { FETCH_ALL_PENDING_LISTING } from '../constants';

export const fetchPendingListing = (): Promise<IListingSubmition[]> => {
  return API.get(config)(`/admin/listing/pending`);
};

export const useFetchPendingListing = () => {
  return useQuery<IListingSubmition[]>(
    [FETCH_ALL_PENDING_LISTING],
    () => fetchPendingListing(),
    {
      keepPreviousData: true,
      retry: 3,
    }
  );
};
