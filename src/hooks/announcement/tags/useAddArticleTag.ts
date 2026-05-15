import { useMutation } from 'react-query';
import { API } from 'api';
import { config } from '../config';
import { IAddArticleTagPayload } from '../types/article/tags';

export const addArticleTag = (tag: IAddArticleTagPayload) => {
  return API.post(config)(`/admin/article/createTag`, tag);
};

export const useAddArticleTag = () => {
  const mutation = useMutation(
    (tag: IAddArticleTagPayload) => addArticleTag(tag),
    {
      retry: 2,
    }
  );
  return mutation;
};
