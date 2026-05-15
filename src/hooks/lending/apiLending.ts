import { API, HTTPMethod } from '@/api';
import { config } from './config';

const apiLending = (method: HTTPMethod) => {
  return API[method](config);
};

export default apiLending;
