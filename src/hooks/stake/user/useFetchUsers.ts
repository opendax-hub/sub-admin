import { useQuery } from 'react-query';
import apiStake from '../apiStake';
import { FETCH_USER_LIST } from '../constants';
import { Account } from '../types/user';
type UserStakeResponse = {
  data: Record<number,Account[]>;
  limit?: number;
  page?: number;
  totalAccount?: number;
  totalMember?: number;
};
export const fetchUser = async (page: number, uid: string, startDate: string, endDate: string) => {
  return await apiStake('get')(`/users?uid=${uid}&startDate=${startDate}&endDate=${endDate}&page=${page}`);
};
export const useFetchUserList = (page: number, uid: string, date: {startDate: string, endDate: string}) => {
  return useQuery<UserStakeResponse>(
    [FETCH_USER_LIST,page, uid, date],
    () => fetchUser(page,uid, date.startDate,date.endDate),
    {
      keepPreviousData: true,
    }
  );
};
