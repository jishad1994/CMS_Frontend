import { Routes } from "@angular/router";
import { guestGuard } from "./guards/guest.guard";
import { authGuard } from "./guards/auth.guard";

export const routes: Routes = [
    {
        path: "",
        loadComponent: () =>
            import("./layouts/mainLayoutComponent.component").then((component) => component.MainLayoutComponent),
        children: [
            {
                path: "",
                redirectTo: "articles",
                pathMatch: "full",
            },

            {
                path: "articles",
                loadComponent: () =>
                    import("./features/articles/article-list/article-list.component").then(
                        (component) => component.ArticleListComponent,
                    ),
            },
            {
                path: "articles/:slug",
                loadComponent: () =>
                    import("./features/articles/article-detail/article-detail.component").then(
                        (component) => component.ArticleDetailComponent,
                    ),
            },
            {
                path: "dashboard",
                canActivate: [authGuard],
                loadComponent: () =>
                    import("./features/dashboard/dashboard.component").then((component) => component.DashboardComponent),
            },
            {
                path: "dashboard/articles/new",
                canActivate: [authGuard],
                loadComponent: () =>
                    import("./features/articles/article-form/article-form.component").then(
                        (component) => component.ArticleFormComponent,
                    ),
            },
            {
                path: "dashboard/articles/:id/edit",
                canActivate: [authGuard],
                loadComponent: () =>
                    import("./features/articles/article-form/article-form.component").then(
                        (component) => component.ArticleFormComponent,
                    ),
            },
        ],
    },

    {
        path: "login",
        canActivate: [guestGuard],
        loadComponent: () => import("./features/auth/login/login.component").then((component) => component.LoginComponent),
    },
    {
        path: "register",
        canActivate: [guestGuard],
        loadComponent: () =>
            import("./features/auth/register/register.component").then((component) => component.RegisterComponent),
    },
    {
        path: "**",
        loadComponent: () =>
            import("./features/not-found/not-found.component").then((component) => component.NotFoundComponent),
    },
];
