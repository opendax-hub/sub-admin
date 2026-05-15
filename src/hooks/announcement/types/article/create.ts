import { Article } from './article';

export interface CreateArticleBody extends Article {}

export interface CreateArticleResponse {
  msg: string;
}
