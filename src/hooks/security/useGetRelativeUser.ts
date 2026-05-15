import { useQuery } from 'react-query';
import apiSecurity from './apiSecurity';
import { RELATIVE_USER } from './constant';

interface RelativeUser {
  id: string;
  email: string;
  role: string;
  state: string;
}
type RelativeUserResponse = {
  data: { users: RelativeUser[] };
};
export const fetchRelativeUser = async (ip: string) => {
  const result = await apiSecurity('get')(`/user/detail/${ip}`);
  return result;
};

export const useFetchRelativeUser = (ip: string) => {
  return useQuery<RelativeUserResponse>([RELATIVE_USER, ip], () =>
    fetchRelativeUser(ip)
  );
};
