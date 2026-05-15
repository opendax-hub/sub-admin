
import { FETCH_MEMBER } from '../constants';
import { useQuery } from 'react-query';
import { member, ourTeamApiResponse } from '../ourTeam.type';
import apiOurTeam from '../apiOurTeam';
import { useDebounce } from '@/hooks/stake/helpers/useDebounce';

export const getAllMember = (search: string) => {
  return apiOurTeam('get')(`/all?search=${search}`);
};

export const useFetchMember = (search: string) => {
  const debounceSearch = useDebounce(search, 500);
 return  useQuery<ourTeamApiResponse<Partial<member>[]>>([FETCH_MEMBER,debounceSearch], () => {
    return getAllMember(debounceSearch);
  });
};
