import { useMutation } from 'react-query';
import { API } from 'api';
import { config } from '../config';
import { ArticleTag } from '../types/article/tags';

export const updateTag = (
  id: string,
  updatedTag: ArticleTag
): Promise<{ message: string }> => {
  return API.put(config)(`/admin/article/tags/${id}`, updatedTag);
};

export const useUpdateArticleTag = () => {
  const mutation = useMutation(
    ({ id, tag }: { id: string; tag: ArticleTag }) => {
      return updateTag(id, tag);
    },
    {
      retry: 2,
    }
  );
  return mutation;
};
