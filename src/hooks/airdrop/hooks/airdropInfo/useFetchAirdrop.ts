import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';
import { FETCH_AIRDROP } from '../../constants';
import { IAirdrop } from '../../model/airdrop';

export const fetchAirdrop = (): Promise<IAirdrop[]> => {
  return API.get(config)(`admin/airdrop/detail`);
};

export const useFetchAirdrop = () => {
  return useQuery<IAirdrop[]>(FETCH_AIRDROP, fetchAirdrop, {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
