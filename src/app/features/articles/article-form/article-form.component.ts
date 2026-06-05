
import { Component, OnInit, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { finalize } from "rxjs";

import { LoadingSpinnerComponent } from "../../../shared/components/loading-spinner/loading-spinner.component";
import { RichTextEditorComponent } from "../../../shared/components/rich-text-editor/rich-text-editor.component";
import { AutofocusDirective } from "../../../shared/directives/autofocus.directive";
import { ArticleStatus } from "../../../models/article.model";
import { ArticleService } from "../../../services/article.service";
import { NotificationService } from "../../../services/notification.service";
import { getControlErrorMessage } from "../../../utils/form-error.util";

interface ArticleForm {
    title: FormControl<string>;
    summary: FormControl<string>;
    content: FormControl<string>;
    status: FormControl<ArticleStatus>;
}

@Component({
    selector: "app-article-form",
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink, LoadingSpinnerComponent, RichTextEditorComponent, AutofocusDirective],
    templateUrl: "./article-form.component.html",
})
export class ArticleFormComponent implements OnInit {
    private readonly route = inject(ActivatedRoute);
    private readonly router = inject(Router);
    private readonly articleService = inject(ArticleService);
    private readonly notificationService = inject(NotificationService);

    articleId: string | null = null;
    isEditMode = false;
    isLoading = false;
    isSubmitting = false;

    readonly form = new FormGroup<ArticleForm>({
        title: new FormControl("", {
            nonNullable: true,
            validators: [Validators.required, Validators.minLength(3), Validators.maxLength(180)],
        }),
        summary: new FormControl("", {
            nonNullable: true,
            validators: [Validators.required, Validators.minLength(10), Validators.maxLength(300)],
        }),
        content: new FormControl("", {
            nonNullable: true,
            validators: [Validators.required, Validators.minLength(10)],
        }),
        status: new FormControl<ArticleStatus>("draft", {
            nonNullable: true,
            validators: [Validators.required],
        }),
    });

    ngOnInit(): void {
        this.articleId = this.route.snapshot.paramMap.get("id");
        this.isEditMode = this.articleId !== null;

        if (this.articleId) {
            this.loadArticle(this.articleId);
        }
    }

    setContent(value: string): void {
        this.form.controls.content.setValue(value);
        this.form.controls.content.markAsDirty();
    }

    submit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.isSubmitting = true;

        const payload = this.form.getRawValue();

        const request$ =
            this.isEditMode && this.articleId
                ? this.articleService.updateArticle(this.articleId, payload)
                : this.articleService.createArticle(payload);

        request$.pipe(finalize(() => (this.isSubmitting = false))).subscribe({
            next: () => {
                this.notificationService.success(
                    this.isEditMode ? "Article updated successfully" : "Article created successfully",
                );
                void this.router.navigate(["/dashboard"]);
            },
            error: () => {
                this.notificationService.error("Failed to save article");
            },
        });
    }

    errorMessage(controlName: keyof ArticleForm, label: string): string {
        return getControlErrorMessage(this.form.controls[controlName], label);
    }

    private loadArticle(articleId: string): void {
        this.isLoading = true;

        this.articleService
            .getMyArticleById(articleId)
            .pipe(finalize(() => (this.isLoading = false)))
            .subscribe({
                next: (article) => {
                    this.form.patchValue({
                        title: article.title,
                        summary: article.summary,
                        content: article.content,
                        status: article.status,
                    });
                },
                error: () => {
                    this.notificationService.error("Could not load article for editing");
                    void this.router.navigate(["/dashboard"]);
                },
            });
    }
}
