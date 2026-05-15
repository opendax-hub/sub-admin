import { API, HTTPMethod } from '@/api';
import { config } from './config';

const apiStake = (method: HTTPMethod) => {
  return API[method](config);
};

export default apiStake;

