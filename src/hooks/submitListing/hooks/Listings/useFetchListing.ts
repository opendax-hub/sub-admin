import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';
import { IListing } from '../../models/Listing';
import { FETCH_LISTING } from '../../constants';

export const fetchListing = (): Promise<IListing[]> => {
  return API.get(config)(`/admin/listing`);
};

export const useFetchListing = () => {
  return useQuery<IListing[]>(FETCH_LISTING, fetchListing, {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
