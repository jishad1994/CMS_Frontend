import { AsyncPipe, DatePipe } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { finalize } from "rxjs";

import { LoadingSpinnerComponent } from "../../shared/components/loading-spinner/loading-spinner.component";
import { PaginationComponent } from "../../shared/components/pagination/pagination.component";
import { AuthStateService } from "../../services/auth-state.service";
import { ArticleService } from "../../services/article.service";
import { NotificationService } from "../../services/notification.service";
import { Article } from "../../models/article.model";
import { PaginationMeta } from "../../models/api-response.model";

@Component({
    selector: "app-dashboard",
    standalone: true,
    imports: [AsyncPipe, DatePipe, RouterLink, LoadingSpinnerComponent, PaginationComponent],
    templateUrl: "./dashboard.component.html",
})
export class DashboardComponent implements OnInit {
    readonly authStateService = inject(AuthStateService);

    private readonly articleService = inject(ArticleService);
    private readonly notificationService = inject(NotificationService);

    articles: Article[] = [];
    pagination: PaginationMeta | null = null;
    isLoading = false;
    readonly limit = 10;

    ngOnInit(): void {
        this.loadArticles(1);
    }

    loadArticles(page: number): void {
        this.isLoading = true;

        this.articleService
            .getMyArticles({ page, limit: this.limit })
            .pipe(finalize(() => (this.isLoading = false)))
            .subscribe({
                next: (result) => {
                    this.articles = result.data;

                    if (result.pagination) {
                        this.pagination = result.pagination;
                    }
                },
                error: () => {
                    this.notificationService.error("Failed to load your articles");
                },
            });
    }

    deleteArticle(articleId: string): void {
        const confirmed = window.confirm("Are you sure you want to delete this article?");

        if (!confirmed) {
            return;
        }

        this.articleService.deleteArticle(articleId).subscribe({
            next: () => {
                this.notificationService.success("Article deleted successfully");
                this.loadArticles(this.pagination?.page ?? 1);
            },
            error: () => {
                this.notificationService.error("Failed to delete article");
            },
        });
    }
}
