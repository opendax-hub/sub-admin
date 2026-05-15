import { useQuery } from 'react-query';
import apiLending from '../apiLending';
import { APILendingResponse } from '../apiResponse';
import {  MEMBER_STATISTIC } from '../constants';
type MemberStatisticData = {
  lendingId: number,
  needToPay: number,
  paid: number,
  currencyId: string,
};
export const fetchMemberStatistic = async ( uid: string, lendingId: string) => {
  const result = await apiLending('get')(`/member/statistic?uid=${uid}&lendingId=${lendingId}`);
  return result;
};

export const useFetchMemberStatistic = (uid: string, lendingId: string) => {
  return useQuery<APILendingResponse< MemberStatisticData[]>>(
    [MEMBER_STATISTIC, uid, lendingId],
    () => fetchMemberStatistic( uid, lendingId),
  );
};
