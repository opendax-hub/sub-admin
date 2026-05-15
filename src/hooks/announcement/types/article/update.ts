import { Article } from './article';

export interface UpdateArticleBody extends Article {}

export interface UpdateResponse {
  msg: string;
}
