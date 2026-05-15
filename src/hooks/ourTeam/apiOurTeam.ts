import { API, HTTPMethod } from '@/api';
import { config } from './config';

const apiOurTeam = (method: HTTPMethod) => {
  return API[method](config);
};

export default apiOurTeam;
