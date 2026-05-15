import { useQuery } from 'react-query';
import apiStake from '../apiStake';
import { FETCH_USER_HISTORY } from '../constants';
import ApiResponse from '../types/apiResponse';
import { history } from '../types/history';
type userHistoryInfo = history & {
  finish_amount: number;
  currency_id: string;
};
export const fetchUserHistory = async (
  member_id: number,
  stake_id: string,
  status: string,
  page: number
) => {
  return await apiStake('get')(
    `/member/history/${member_id}?page=${page}&stake_id=${stake_id}&status=${status}`
  );
};
export const useUserHistory = (
  member_id: number,
  status: string,
  stake_id: string,
  page: number
) => {
  return useQuery<ApiResponse<userHistoryInfo[]>>(
    [FETCH_USER_HISTORY, member_id, stake_id, status, page],
    () => fetchUserHistory(member_id, stake_id, status, page),
    {
      keepPreviousData: true,
    }
  );
};
