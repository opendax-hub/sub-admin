import { API } from 'api';
import { config } from '../../config';
import { useQuery } from 'react-query';
import { FETCH_TRADERS } from '../../constants';
import { IMember } from '@/hooks/profit/models';

export const getTraders = () => {
  return API.get(config)(`/bots-info/traders`);
};
export const useGetTraders = () => {
  return useQuery<IMember[]>([FETCH_TRADERS], () => getTraders(), {
    refetchOnWindowFocus: true,
    retry: 3,
  });
};
