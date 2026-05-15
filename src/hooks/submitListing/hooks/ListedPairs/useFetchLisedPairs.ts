import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';
import { FETCH_LISTEDPAIR } from '../../constants';
import { IListedPair } from '../../models/LisedPair';

export const fetchLisedPairs = (): Promise<IListedPair[]> => {
  return API.get(config)(`/admin/listing/lisedPair`);
};

export const useFetchLisedPairs = () => {
  return useQuery<IListedPair[]>(FETCH_LISTEDPAIR, fetchLisedPairs, {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
