import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { IListingSubmition } from '../models';
import { FETCH_ALL_APPROVED_LISTING } from '../constants';

export const fetchApprovedListing = (): Promise<IListingSubmition[]> => {
  return API.get(config)(`/admin/listing/approved`);
};

export const useFetchApprovedListing = () => {
  return useQuery<IListingSubmition[]>(
    [FETCH_ALL_APPROVED_LISTING],
    () => fetchApprovedListing(),
    {
      keepPreviousData: true,
      retry: 3,
    }
  );
};
