import { CommonModule, DatePipe } from "@angular/common";
import { Component, OnInit, inject } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { finalize } from "rxjs";

import { LoadingSpinnerComponent } from "../../../shared/components/loading-spinner/loading-spinner.component";
import { ArticleService } from "../../../services/article.service";
import { NotificationService } from "../../../services/notification.service";
import { Article } from "../../../models/article.model";

@Component({
    selector: "app-article-detail",
    standalone: true,
    imports: [DatePipe, RouterLink, LoadingSpinnerComponent, CommonModule],
    styleUrl: "./article-detail.component.css",
    templateUrl: "./article-detail.component.html",
})
export class ArticleDetailComponent implements OnInit {
    private readonly route = inject(ActivatedRoute);
    private readonly articleService = inject(ArticleService);
    private readonly notificationService = inject(NotificationService);

    article: Article | null = null;
    isLoading = false;

    ngOnInit(): void {
        const slug = this.route.snapshot.paramMap.get("slug");

        if (!slug) {
            this.notificationService.error("Invalid article URL");
            return;
        }

        this.isLoading = true;

        this.articleService
            .getArticleBySlug(slug)
            .pipe(finalize(() => (this.isLoading = false)))
            .subscribe({
                next: (response) => {
                    this.article = response.data;
                },
                error: () => {
                    this.article = null;
                    this.notificationService.error("Article not found");
                },
            });
    }
}
