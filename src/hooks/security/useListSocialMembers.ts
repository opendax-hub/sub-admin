import { useQuery } from 'react-query';
import apiSecurity from './apiSecurity';
export const fetchSocialMember = async () => {
  const result = await apiSecurity('get')(`social-members`);
  return result;
};

export const useFetchSocialMember = () => {
  return useQuery(["SOCIAL_MEMBER"], () => fetchSocialMember());
};
