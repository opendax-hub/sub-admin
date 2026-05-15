import { API } from 'api';
import { useMutation } from 'react-query';
import { config } from '../config';
export const deleteArticleTag = (id: string) => {
  return API.delete(config)(`/admin/article/tags/${id}`);
};

export const useDeleteArticleTag = () => {
  const mutation = useMutation((id: string) => deleteArticleTag(id));
  return mutation;
};
