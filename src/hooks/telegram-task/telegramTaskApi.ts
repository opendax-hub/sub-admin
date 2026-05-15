import { API, HTTPMethod, RequestOptions } from '@/api';
const config: RequestOptions = {
  apiVersion: 'telegramTask',
};
const apiTelegramTask = (method: HTTPMethod) => {
  return API[method](config);
};

export default apiTelegramTask;
