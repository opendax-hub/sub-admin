import { API, HTTPMethod, RequestOptions } from '@/api';
const config: RequestOptions = {
  apiVersion: 'markettime',
};
const apiMarketTime = (method: HTTPMethod) => {
  return API[method](config);
};

export default apiMarketTime;
