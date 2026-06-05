import { Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { finalize } from "rxjs";
import { AutofocusDirective } from "../../../shared/directives/autofocus.directive";
import { AuthStateService } from "../../../services/auth-state.service";
import { NotificationService } from "../../../services/notification.service";
import { getControlErrorMessage } from "../../../utils/form-error.util";

interface LoginForm {
    email: FormControl<string>;
    password: FormControl<string>;
}

@Component({
    selector: "app-login",
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink, AutofocusDirective],
    templateUrl: "./login.component.html",
})
export class LoginComponent {
    private readonly authStateService = inject(AuthStateService);
    private readonly notificationService = inject(NotificationService);
    private readonly router = inject(Router);
    showPassword = false;
    isSubmitting = false;

    readonly form = new FormGroup<LoginForm>({
        email: new FormControl("", {
            nonNullable: true,
            validators: [Validators.required, Validators.email],
        }),
        password: new FormControl("", {
            nonNullable: true,
            validators: [Validators.required],
        }),
    });

    submit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.isSubmitting = true;

        this.authStateService
            .login(this.form.getRawValue())
            .pipe(finalize(() => (this.isSubmitting = false)))
            .subscribe({
                next: () => {
                    this.notificationService.success("Login successful");
                    void this.router.navigate(["/dashboard"]);
                },
                error: () => {
                    this.notificationService.error("Login failed");
                },
            });
    }

    errorMessage(controlName: keyof LoginForm, label: string): string {
        return getControlErrorMessage(this.form.controls[controlName], label);
    }
}
