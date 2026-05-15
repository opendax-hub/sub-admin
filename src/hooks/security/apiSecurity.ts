import { API, HTTPMethod, RequestOptions } from '@/api';
const config: RequestOptions = {
    apiVersion: 'security',
  };
const apiSecurity = (method: HTTPMethod) => {
  return API[method](config);
};

export default apiSecurity;
