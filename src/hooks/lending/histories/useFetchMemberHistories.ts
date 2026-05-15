import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import {  MEMBER_HISTORIES } from '../constants';
import { APILendingResponse } from '../apiResponse';
import { HistoryAttributes } from './type';

type MemberHistoriesData = {
  histories: HistoryAttributes[];
  total: number;
  page: number;
  limit: number;
};
export const fetchMemberHistories = async (
uid: string,
  lendingId: string,
  page: number,
  status: string
) => {
  const result = await apiLending('get')(
    `/member/histories?uid=${uid}&lendingId=${lendingId}&status=${status}&page=${page}`
  );
  return result;
};

export const useFetchMemberHistories = (  uid: string,lendingId: string, page: number, status: string) => {
  return useQuery<APILendingResponse< MemberHistoriesData>>(
    [MEMBER_HISTORIES, lendingId, uid, page, status],
    () => fetchMemberHistories(uid, lendingId,  page, status),
    {
      keepPreviousData: true,
    }
  );
};
