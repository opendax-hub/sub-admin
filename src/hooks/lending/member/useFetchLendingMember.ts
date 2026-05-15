import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import { APILendingResponse } from '../apiResponse';
import { MEMBER_LENDING } from '../constants';
type Member = {
  id: string;
  uid: string;
  memberId: string;
  currencyId: string;
  balance: string;
  locked: string;
  createdAt: string;
  updatedAt: string;
  block: number;
};

type MemberData = [string, Member[]];

type MemberLendingData = {
  members: MemberData[];
  total: number;
  page: number;
  limit: number;
};
export const fetchMemberLending = async (page: number, uid: string) => {
  const result = await apiLending('get')(`/members?page=${page}&uid=${uid}`);
  return result;
};

export const useFetchMemberLending = (page: number, uid: string) => {
  return useQuery<APILendingResponse<MemberLendingData>>(
    [MEMBER_LENDING, uid, page],
    () => fetchMemberLending(page, uid),
    {
      keepPreviousData: true,
    }
  );
};
