import { Component, inject } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { finalize } from "rxjs";

import { AutofocusDirective } from "../../../shared/directives/autofocus.directive";
import { AuthStateService } from "../../../services/auth-state.service";
import { NotificationService } from "../../../services/notification.service";
import { getControlErrorMessage } from "../../../utils/form-error.util";

interface RegisterForm {
    name: FormControl<string>;
    email: FormControl<string>;
    password: FormControl<string>;
}

@Component({
    selector: "app-register",
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink, AutofocusDirective],
    templateUrl: "./register.component.html",
})
export class RegisterComponent {
    private readonly authStateService = inject(AuthStateService);
    private readonly notificationService = inject(NotificationService);
    private readonly router = inject(Router);
    showPassword = false;
    isSubmitting = false;

    readonly form = new FormGroup<RegisterForm>({
        name: new FormControl("", {
            nonNullable: true,
            validators: [Validators.required, Validators.minLength(2), Validators.maxLength(80)],
        }),
        email: new FormControl("", {
            nonNullable: true,
            validators: [Validators.required, Validators.email],
        }),
        password: new FormControl("", {
            nonNullable: true,
            validators: [Validators.required, Validators.minLength(6), Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).+$/)],
        }),
    });

    submit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }

        this.isSubmitting = true;

        this.authStateService
            .register(this.form.getRawValue())
            .pipe(finalize(() => (this.isSubmitting = false)))
            .subscribe({
                next: () => {
                    this.notificationService.success("Registration successful");
                    void this.router.navigate(["/dashboard"]);
                },
                error: () => {
                    this.notificationService.error("Registration failed");
                },
            });
    }

    errorMessage(controlName: keyof RegisterForm, label: string): string {
        return getControlErrorMessage(this.form.controls[controlName], label);
    }
}
