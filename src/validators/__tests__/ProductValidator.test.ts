import { ProductValidator } from '../ProductValidator';
import { CreateProductDTO, UpdateProductDTO } from '../../types';
import { ProductCategory } from '../../entities/Product';

describe('ProductValidator', () => {
  let validator: ProductValidator;

  beforeEach(() => {
    validator = new ProductValidator();
  });

  describe('validateCreate', () => {
    it('should pass validation for valid product data', () => {
      const validData: CreateProductDTO = {
        supplier_id: 1,
        title: 'Test Product',
        price: 99.99,
        stock_quantity: 10,
        category: ProductCategory.ELECTRONICS
      };

      const result = validator.validateCreate(validData);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });

    it('should fail validation when title is missing', () => {
      const invalidData: CreateProductDTO = {
        supplier_id: 1,
        title: '',
        price: 99.99,
        stock_quantity: 10,
        category: ProductCategory.ELECTRONICS
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'title',
        message: 'Title is required'
      });
    });

    it('should fail validation when title is too long', () => {
      const invalidData: CreateProductDTO = {
        supplier_id: 1,
        title: 'A'.repeat(101),
        price: 99.99,
        stock_quantity: 10,
        category: ProductCategory.ELECTRONICS
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'title',
        message: 'Title must not exceed 100 characters'
      });
    });

    it('should fail validation when price is zero or negative', () => {
      const invalidData: CreateProductDTO = {
        supplier_id: 1,
        title: 'Test Product',
        price: 0,
        stock_quantity: 10,
        category: ProductCategory.ELECTRONICS
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'price',
        message: 'Price must be greater than 0'
      });
    });

    it('should fail validation when stock_quantity is negative', () => {
      const invalidData: CreateProductDTO = {
        supplier_id: 1,
        title: 'Test Product',
        price: 99.99,
        stock_quantity: -1,
        category: ProductCategory.ELECTRONICS
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'stock_quantity',
        message: 'Stock quantity must be 0 or greater'
      });
    });

    it('should fail validation when category is invalid', () => {
      const invalidData: CreateProductDTO = {
        supplier_id: 1,
        title: 'Test Product',
        price: 99.99,
        stock_quantity: 10,
        category: 'INVALID' as ProductCategory
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'category',
        message: 'Category must be one of: ELECTRONICS, FASHION, HOME, OTHER'
      });
    });

    it('should fail validation when supplier_id is invalid', () => {
      const invalidData: CreateProductDTO = {
        supplier_id: 0,
        title: 'Test Product',
        price: 99.99,
        stock_quantity: 10,
        category: ProductCategory.ELECTRONICS
      };

      const result = validator.validateCreate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'supplier_id',
        message: 'Supplier ID must be a positive integer'
      });
    });
  });

  describe('validateUpdate', () => {
    it('should pass validation for valid update data', () => {
      const validData: UpdateProductDTO = {
        title: 'Updated Product',
        price: 149.99
      };

      const result = validator.validateUpdate(validData);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });

    it('should fail validation when no fields are provided', () => {
      const invalidData: UpdateProductDTO = {};

      const result = validator.validateUpdate(invalidData);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'general',
        message: 'At least one field must be provided for update'
      });
    });

    it('should pass validation for partial updates', () => {
      const validData: UpdateProductDTO = {
        stock_quantity: 20
      };

      const result = validator.validateUpdate(validData);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });
  });

  describe('validateStockUpdate', () => {
    it('should pass validation for valid stock quantity', () => {
      const result = validator.validateStockUpdate(50);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });

    it('should pass validation for zero stock quantity', () => {
      const result = validator.validateStockUpdate(0);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });

    it('should fail validation for negative stock quantity', () => {
      const result = validator.validateStockUpdate(-1);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'stock_quantity',
        message: 'Stock quantity must be 0 or greater'
      });
    });

    it('should fail validation for non-integer stock quantity', () => {
      const result = validator.validateStockUpdate(10.5);
      expect(result).toBe(false);
      expect(validator.getErrors()).toContainEqual({
        field: 'stock_quantity',
        message: 'Stock quantity must be an integer'
      });
    });
  });

  describe('validate', () => {
    it('should handle undefined values gracefully', () => {
      const data: UpdateProductDTO = {
        title: undefined,
        price: undefined,
        stock_quantity: undefined,
        category: undefined
      };

      const result = validator.validate(data);
      expect(result).toBe(true);
      expect(validator.getErrors()).toHaveLength(0);
    });
  });
});
