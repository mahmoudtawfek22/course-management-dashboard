import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// strictly greater than `min`; empty values pass (pair with Validators.required)
export function greaterThan(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;
    if (value === null || value === undefined || value === '') {
      return null;
    }
    return Number(value) > min ? null : { greaterThan: { min } };
  };
}
