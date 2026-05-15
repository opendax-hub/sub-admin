import { API, HTTPMethod, RequestOptions } from '@/api';
const config: RequestOptions = {
  apiVersion: 'peatio',
};
const apiMarket = (method: HTTPMethod) => {
  return API[method](config);
};

export default apiMarket;
