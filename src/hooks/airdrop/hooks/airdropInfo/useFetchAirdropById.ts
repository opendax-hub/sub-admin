import { API } from '@/api';
import { config } from '../../config';
import { useQuery } from 'react-query';
import { FETCH_AIRDROP_DETAIL } from '../../constants';
import { IAirdrop } from '../../model/airdrop';

export const fetchAirdropById = (airdropId: string): Promise<IAirdrop> => {
  return API.get(config)(`admin/airdrop/detail/${airdropId}`);
};

export const useFetchAirdropById = (airdropId: string) => {
  return useQuery<IAirdrop>(
    [FETCH_AIRDROP_DETAIL, airdropId],
    () => fetchAirdropById(airdropId),
    {
      refetchOnWindowFocus: true,
      retry: 3,
    }
  );
};
