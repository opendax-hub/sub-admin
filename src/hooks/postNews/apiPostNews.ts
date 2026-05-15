import { API, HTTPMethod } from '@/api';
import { config } from './config';

const apiPostNews = (method: HTTPMethod) => {
  return API[method](config);
};

export default apiPostNews;