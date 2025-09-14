import { SupplierValidator } from '../SupplierValidator';
import { CreateSupplierDTO, UpdateSupplierDTO } from '../../types';
import { Country } from '../../entities/Supplier';

describe('SupplierValidator', () => {
  let validator: SupplierValidator;

  beforeEach(() => {
    validator = new SupplierValidator();
  });

  describe('validateCreate', () => {
    it('should pass validation for valid supplier data', () => {
      const validData: CreateSupplierDTO = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        country: Country.US
      };

      const result = validator.validateCreate(validData);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });

    it('should fail validation when name is missing', () => {
      const invalidData: CreateSupplierDTO = {
        name: '',
        email: 'john@example.com',
        phone: '9876543210',
        country: Country.US
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'name',
        message: 'Name is required'
      });
    });

    it('should fail validation when name is too short', () => {
      const invalidData: CreateSupplierDTO = {
        name: 'J',
        email: 'john@example.com',
        phone: '9876543210',
        country: Country.US
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'name',
        message: 'Name must be at least 2 characters long'
      });
    });

    it('should fail validation when email is invalid', () => {
      const invalidData: CreateSupplierDTO = {
        name: 'John Doe',
        email: 'invalid-email',
        phone: '9876543210',
        country: Country.US
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'email',
        message: 'Email must be a valid email address'
      });
    });

    it('should fail validation when phone is invalid', () => {
      const invalidData: CreateSupplierDTO = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '1234567890',
        country: Country.US
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'phone',
        message: 'Phone must be 10 digits starting with 7-9'
      });
    });

    it('should fail validation when country is invalid', () => {
      const invalidData: CreateSupplierDTO = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        country: 'INVALID' as Country
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'country',
        message: 'Country must be a valid country code'
      });
    });

    it('should fail validation when required fields are missing', () => {
      const invalidData = {} as CreateSupplierDTO;

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toHaveLength(4);
    });
  });

  describe('validateUpdate', () => {
    it('should pass validation for valid update data', () => {
      const validData: UpdateSupplierDTO = {
        name: 'Jane Doe',
        email: 'jane@example.com'
      };

      const result = validator.validateUpdate(validData);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });

    it('should fail validation when no fields are provided', () => {
      const invalidData: UpdateSupplierDTO = {};

      const result = validator.validateUpdate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'general',
        message: 'At least one field must be provided for update'
      });
    });

    it('should fail validation when provided fields are invalid', () => {
      const invalidData: UpdateSupplierDTO = {
        name: 'J',
        email: 'invalid-email',
        phone: '1234567890'
      };

      const result = validator.validateUpdate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toHaveLength(3);
    });
  });

  describe('validate', () => {
    it('should handle undefined values gracefully', () => {
      const data: UpdateSupplierDTO = {
        name: undefined,
        email: undefined,
        phone: undefined,
        country: undefined
      };

      const result = validator.validate(data);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });
  });
});
