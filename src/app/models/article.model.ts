import { PaginationMeta } from './api-response.model';

export type ArticleStatus = 'draft' | 'published';

export interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  status: ArticleStatus;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateArticleRequest {
  title: string;
  summary: string;
  content: string;
  status?: ArticleStatus;
}

export interface UpdateArticleRequest {
  title?: string;
  summary?: string;
  content?: string;
  status?: ArticleStatus;
}

export interface ArticlePage {
  articles: Article[];
  paginationMeta: PaginationMeta;
}

export interface ArticleQuery {
  page: number;
  limit: number;
}
