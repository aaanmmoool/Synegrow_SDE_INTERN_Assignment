import { BaseValidator } from './BaseValidator';
import { CreateSupplierDTO, UpdateSupplierDTO } from '../types';
import { Country } from '../entities/Supplier';

export class SupplierValidator extends BaseValidator {
  public validate(data: CreateSupplierDTO | UpdateSupplierDTO): boolean {
    this.clearErrors();

    // Validate name
    if ('name' in data && data.name !== undefined) {
      if (!this.isNotEmpty(data.name)) {
        this.addError('name', 'Name is required');
      } else if (data.name.length < 2) {
        this.addError('name', 'Name must be at least 2 characters long');
      }
    }

    // Validate email
    if ('email' in data && data.email !== undefined) {
      if (!this.isNotEmpty(data.email)) {
        this.addError('email', 'Email is required');
      } else if (!this.isValidEmail(data.email)) {
        this.addError('email', 'Email must be a valid email address');
      }
    }

    // Validate phone
    if ('phone' in data && data.phone !== undefined) {
      if (!this.isNotEmpty(data.phone)) {
        this.addError('phone', 'Phone is required');
      } else if (!this.isValidPhone(data.phone)) {
        this.addError('phone', 'Phone must be 10 digits starting with 7-9');
      }
    }

    // Validate country
    if ('country' in data && data.country !== undefined) {
      if (!this.isNotEmpty(data.country)) {
        this.addError('country', 'Country is required');
      } else if (!Object.values(Country).includes(data.country)) {
        this.addError('country', 'Country must be a valid country code');
      }
    }

    return !this.hasErrors();
  }

  public validateCreate(data: CreateSupplierDTO): boolean {
    this.clearErrors();
    
    // For create operations, all fields are required
    const requiredFields: (keyof CreateSupplierDTO)[] = ['name', 'email', 'phone', 'country'];
    
    for (const field of requiredFields) {
      if (data[field] === undefined || data[field] === null || data[field] === '') {
        const fieldName = field.charAt(0).toUpperCase() + field.slice(1);
        this.addError(field, `${fieldName} is required`);
      }
    }

    // If there are missing required fields, don't proceed with validation
    if (this.hasErrors()) {
      return false;
    }

    return this.validate(data);
  }

  public validateUpdate(data: UpdateSupplierDTO): boolean {
    // For update operations, at least one field must be provided
    const hasAnyField = Object.values(data).some(value => value !== undefined && value !== null);
    
    if (!hasAnyField) {
      this.addError('general', 'At least one field must be provided for update');
      return false;
    }

    return this.validate(data);
  }
}
