export interface Article {
  id?: number;
  state?: boolean;
  priority?: number;
  photo_url?: string;
  tags?: string;
  category?: string;
  created_at?: Date;
  updated_at?: Date;
  published_at?: Date;
  translations?: IArticletranslation[];
}

export interface IArticletranslation {
  id?: number;
  language: string;
  headline: string;
  description: string;
  body: string;
}
