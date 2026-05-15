import { useQuery } from 'react-query';
import { config } from '../../config';
import { API } from 'api';
import { FETCH_ALL_AIRDROP_TASK } from '../../constants';
import { IAirdrop } from '../../model/airdrop';

export const fetchAllAirdropTasks = (): Promise<IAirdrop[]> => {
  return API.get(config)(`admin/gifts`);
};

export const useFetchAllAirdropTask = () => {
  return useQuery<IAirdrop[]>(FETCH_ALL_AIRDROP_TASK, fetchAllAirdropTasks, {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
