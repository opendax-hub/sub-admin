import { API } from '@/api';
import { config } from '../../config';
import { useQuery } from 'react-query';
import { FETCH_DETAIL_LISTING } from '../../constants';
import { IListing } from '../../models/Listing';

export const fetchListingById = (listingId: string): Promise<IListing> => {
  return API.get(config)(`/admin/listing/detail/${listingId}`);
};

export const useFetchListingById = (listingId: string) => {
  return useQuery<IListing>(
    [FETCH_DETAIL_LISTING, listingId],
    () => fetchListingById(listingId),
    {
      refetchOnWindowFocus: true,
      retry: 3,
    }
  );
};
