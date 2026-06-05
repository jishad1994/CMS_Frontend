import { AbstractControl } from '@angular/forms';

export const  getControlErrorMessage = (
  control: AbstractControl<unknown, unknown> | null,
  label: string
): string => {
  if (!control || !control.errors || !control.touched) {
    return '';
  }

  if (control.errors['required']) {
    return `${label} is required`;
  }

  if (control.errors['email']) {
    return `Please enter a valid email address`;
  }

  if (control.errors['minlength']) {
    const value = control.errors['minlength'] as { requiredLength: number };
    return `${label} must be at least ${value.requiredLength} characters`;
  }

  if (control.errors['maxlength']) {
    const value = control.errors['maxlength'] as { requiredLength: number };
    return `${label} must be less than ${value.requiredLength} characters`;
  }

  return `${label} is invalid`;
};
