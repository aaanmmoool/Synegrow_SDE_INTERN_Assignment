import { ValidationError } from '../types';

export abstract class BaseValidator {
  protected errors: ValidationError[] = [];

  protected addError(field: string, message: string): void {
    this.errors.push({ field, message });
  }

  protected isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  protected isValidPhone(phone: string): boolean {
    const phoneRegex = /^[7-9]\d{9}$/;
    return phoneRegex.test(phone);
  }

  protected isNotEmpty(value: string): boolean {
    return Boolean(value && value.trim().length > 0);
  }

  protected isPositiveNumber(value: number): boolean {
    return value > 0;
  }

  protected isNonNegativeNumber(value: number): boolean {
    return value >= 0;
  }

  public getErrors(): ValidationError[] {
    return this.errors;
  }

  public hasErrors(): boolean {
    return this.errors.length > 0;
  }

  public clearErrors(): void {
    this.errors = [];
  }

  public abstract validate(data: any): boolean;
}
