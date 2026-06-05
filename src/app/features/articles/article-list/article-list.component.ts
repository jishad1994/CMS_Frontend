import { DatePipe } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { finalize } from "rxjs";

import { LoadingSpinnerComponent } from "../../../shared/components/loading-spinner/loading-spinner.component";
import { PaginationComponent } from "../../../shared/components/pagination/pagination.component";
import { PlainTextPipe } from "../../../shared/pipes/plain-text.pipe";
import { ArticleService } from "../../../services/article.service";
import { NotificationService } from "../../../services/notification.service";
import { Article } from "../../../models/article.model";
import { PaginationMeta } from "../../../models/api-response.model";

@Component({
    selector: "app-article-list",
    standalone: true,
    imports: [DatePipe, RouterLink, LoadingSpinnerComponent, PaginationComponent, PlainTextPipe],
    templateUrl: "./article-list.component.html",
})
export class ArticleListComponent implements OnInit {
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
            .getPublishedArticles({ page, limit: this.limit })
            .pipe(finalize(() => (this.isLoading = false)))
            .subscribe({
                next: (result) => {
                    this.articles = result.data;
                  
                    this.pagination = result.pagination ?? null;
                },
                error: (error) => {
                    this.notificationService.error(error.message ?? "Failed to load articles");
                },
            });
    }
}
