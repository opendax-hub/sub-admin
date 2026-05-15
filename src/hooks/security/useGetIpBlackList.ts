import { useQuery } from 'react-query';
import { IP_BLACK_LIST } from './constant';
import apiSecurity from './apiSecurity';
interface IPBlackListData {
    ip: string;
    userId: string;
}
type IPBlackListResponse = {
  data: { ips: IPBlackListData[] };
};
export const fetchIpBlackList = async () => {
  const result = await apiSecurity('get')(`/ip/all`);
  return result;
};

export const useFetchIpBlackList = () => {
  return useQuery<IPBlackListResponse>([IP_BLACK_LIST], () => fetchIpBlackList());
};
