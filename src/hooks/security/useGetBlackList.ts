import { useQuery } from 'react-query';
import { BLACK_LIST } from './constant';
import apiSecurity from './apiSecurity';
interface BlackListData {
  id: string;
  userId: string;
  uid: string;
  email: string;
  createdAt: string;
  isBanned: string;
  userIp: string;
  userIpCountry: string;
}
type CheckUserResponse = {
  data: { users: BlackListData[] };
};
export const fetchBlackList = async (userId: string) => {
  const result = await apiSecurity('get')(`/user/all?userId=${userId}`);
  return result;
};

export const useFetchBlackList = (userId: string) => {
  return useQuery<CheckUserResponse>([BLACK_LIST, userId], () => fetchBlackList(userId));
};
