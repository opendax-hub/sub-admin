import { useQuery } from 'react-query';
import apiStake from '../apiStake';
import { FETCH_USER_STATISTIC } from '../constants';
import { useDebounce } from '../helpers/useDebounce';

type PaymentInfo = {
  needToPay: number;
  paid: number;
  totalAmount: number;
};
export type UserStatisticResponse = {
  data: Record<string, PaymentInfo>;
};
export const fetchUserStatistic = async (member_id: string, currency_id: string) => {
  const result = await apiStake('get')(`member/statistic/${member_id}?currency_id=${currency_id}`);
  return result;
};

export const useFetchUserStatistic = (member_id: string, currency_id: string) => {
  const debounceSearch = useDebounce(currency_id, 500);
  return useQuery<UserStatisticResponse>(
    [FETCH_USER_STATISTIC, member_id,debounceSearch],
    () => fetchUserStatistic(member_id, debounceSearch)
  );
};
