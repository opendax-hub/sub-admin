import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_ALL_LISTING_PACKS } from '../constants';
import { Pack } from '../models/pack';

export const fetchListingPacks = (): Promise<Pack[]> => {
  return API.get(config)(`/user/listing/packs`);
};

export const useFetchListingPacks = () => {
  return useQuery<Pack[]>(
    [FETCH_ALL_LISTING_PACKS],
    () => fetchListingPacks(),
    {
      keepPreviousData: true,
      retry: 3,
    }
  );
};
