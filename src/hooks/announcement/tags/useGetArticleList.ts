import { API } from 'api';
import { useQuery } from 'react-query';
import { config } from '../config';
import { FETCH_TAG_LIST } from '../constants';
import { ArticleTag } from '../types/article/tags';

export const getArticleTagList = () => {
  return API.get(config)(`/admin/article/tags`);
};

export const useGetArticleTagList = () => {
  return useQuery<ArticleTag[]>(
    [FETCH_TAG_LIST],
    () => getArticleTagList(),
    {
      keepPreviousData: false,
    }
  );
};
