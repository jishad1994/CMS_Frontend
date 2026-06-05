import { environment } from "../environments/environment";

export const baseUrl = environment.apiBaseUrl;
export const authBaseUrl = environment.authBaseUrl;
export const articlesBaseUrl = environment.articlesBaseUrl;

export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: `${baseUrl}${authBaseUrl}/login`,

        LOGOUT: `${baseUrl}${authBaseUrl}/logout`,

        REGISTER: `${baseUrl}${authBaseUrl}/register`,

        REFRESH: `${baseUrl}${authBaseUrl}/refresh`,
    },

    ARTICLES: {
        GET_ALL_PUBLISHED: `${baseUrl}${articlesBaseUrl}`,

        CREATE_ARTICLE: `${baseUrl}${articlesBaseUrl}`,

        GET_MY_ARTICLES: `${baseUrl}${articlesBaseUrl}/my-articles`,

        UPDATE_ARTICLE: (id: string) => `${baseUrl}${articlesBaseUrl}/${id}`,

        DELETE_ARTICLE: (id: string) => `${baseUrl}${articlesBaseUrl}/${id}`,

        GET_ARTILCES_BY_SLUG: (slug: string) => `${baseUrl}${articlesBaseUrl}/slug/${slug}`,

        GET_ARTILCE_BY_ID: (id: string) => `${baseUrl}${articlesBaseUrl}/${id}`,
    },
};
