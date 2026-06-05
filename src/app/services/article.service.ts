import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, map } from "rxjs";

import { ApiResponse, PaginationMeta } from "../models/api-response.model";
import { Article, ArticlePage, ArticleQuery, CreateArticleRequest, UpdateArticleRequest } from "../models/article.model";
import { API_ENDPOINTS } from "../constants/api.endpoints.constants";

@Injectable({
    providedIn: "root",
})
export class ArticleService {
    private readonly http = inject(HttpClient);

    getPublishedArticles(query: ArticleQuery): Observable<ApiResponse<Article[]>> {
        const params = this.buildPaginationParams(query);

        return this.http.get<ApiResponse<Article[]>>(API_ENDPOINTS.ARTICLES.GET_ALL_PUBLISHED, { params });
        // .pipe(
        //     map((response) => {
        //         return response.data ?? this.emptyArticlePage(query);
        //     }),
        // );
    }

    getArticleBySlug(slug: string): Observable<ApiResponse<Article>> {
        return this.http.get<ApiResponse<Article>>(API_ENDPOINTS.ARTICLES.GET_ARTILCES_BY_SLUG(slug)).pipe(
            map((response) => {
                if (!response.data) {
                    throw new Error(response.message ?? "Article not found");
                }

                return response;
            }),
        );
    }

    getMyArticles(query: ArticleQuery): Observable<ApiResponse<Article[]>> {
        const params = this.buildPaginationParams(query);

        return this.http.get<ApiResponse<Article[]>>(API_ENDPOINTS.ARTICLES.GET_MY_ARTICLES, {
            params,
        });
        // .pipe(
        //     map((response) => {
        //         return {
        //             articles: response.data ?? [],
        //             paginationMeta: response.pagination ?? this.emptyPaginationMeta(query),
        //         };
        //     }),
        // );
    }

   
    getMyArticleById(articleId: string): Observable<Article> {
        return this.http.get<ApiResponse<Article>>(API_ENDPOINTS.ARTICLES.GET_ARTILCE_BY_ID(articleId)).pipe(
            map((response) => {
                const article = response.data;

                if (!article) {
                    throw new Error("Article not found");
                }

                return article;
            }),
        );
    }

    createArticle(payload: CreateArticleRequest): Observable<Article> {
        return this.http.post<ApiResponse<Article>>(API_ENDPOINTS.ARTICLES.CREATE_ARTICLE, payload).pipe(
            map((response) => {
                if (!response.data) {
                    throw new Error(response.message ?? "Article creation failed");
                }

                return response.data;
            }),
        );
    }

    updateArticle(articleId: string, payload: UpdateArticleRequest): Observable<Article> {
        return this.http.put<ApiResponse<Article>>(API_ENDPOINTS.ARTICLES.UPDATE_ARTICLE(articleId), payload).pipe(
            map((response) => {
                if (!response.data) {
                    throw new Error(response.message ?? "Article update failed");
                }

                return response.data;
            }),
        );
    }

    deleteArticle(articleId: string): Observable<void> {
        return this.http
            .delete<ApiResponse<{ message: string }>>(API_ENDPOINTS.ARTICLES.DELETE_ARTICLE(articleId))
            .pipe(map(() => undefined));
    }

    private buildPaginationParams(query: ArticleQuery): HttpParams {
        return new HttpParams().set("page", query.page).set("limit", query.limit);
    }

    private emptyArticlePage(query: ArticleQuery): ArticlePage {
        return {
            articles: [],
            paginationMeta: this.emptyPaginationMeta(query),
        };
    }

    private emptyPaginationMeta(query: ArticleQuery): PaginationMeta {
        return {
            page: query.page,
            limit: query.limit,
            totalItems: 0,
            totalPages: 0,
            hasNextPage: false,
            hasPrevPage: false,
        };
    }
}
