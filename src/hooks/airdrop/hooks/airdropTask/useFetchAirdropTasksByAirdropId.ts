import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from '@/api';
import { IAirdropTask } from '../../model/airdrop';
import { FETCH_AIRDROP_TASK_BY_ID } from '../../constants';

export const fetchAirdropTasksByAirdropId = (
  airdropId: string
): Promise<IAirdropTask[]> => {
  return API.get(config)(`admin/gifts/airdrop/${airdropId}`);
};

export const useFetchAirdropTasksByAirdropId = (airdropId: string) => {
  return useQuery<IAirdropTask[]>(
    [FETCH_AIRDROP_TASK_BY_ID, airdropId],
    () => fetchAirdropTasksByAirdropId(airdropId),
    {
      refetchOnWindowFocus: true,
      retry: 3,
    }
  );
};
