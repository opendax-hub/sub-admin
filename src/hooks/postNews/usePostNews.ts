import { useMutation } from 'react-query';
import apiPostNews from './apiPostNews';
import { notification } from 'antd';

const postNews = async (body: any) => {
  return await apiPostNews('post')(`${body.type}`, body.data);
};
export const usePostNews = () => {
  return useMutation('POST_NEWS', postNews, {
    onSuccess() {
      notification.success({ message: 'Post successfully' });
    },
    onError() {
      notification.error({ message: 'Post failed' });
    },
  });
};
