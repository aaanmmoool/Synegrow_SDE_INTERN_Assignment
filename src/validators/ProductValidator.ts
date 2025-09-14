import { BaseValidator } from './BaseValidator';
import { CreateProductDTO, UpdateProductDTO } from '../types';
import { ProductCategory } from '../entities/Product';

export class ProductValidator extends BaseValidator {
  public validate(data: CreateProductDTO | UpdateProductDTO): boolean {
    this.clearErrors();

    // Validate supplier_id
    if ('supplier_id' in data && data.supplier_id !== undefined) {
      if (!Number.isInteger(data.supplier_id) || data.supplier_id <= 0) {
        this.addError('supplier_id', 'Supplier ID must be a positive integer');
      }
    }

    // Validate title
    if ('title' in data && data.title !== undefined) {
      if (!this.isNotEmpty(data.title)) {
        this.addError('title', 'Title is required');
      } else if (data.title.length > 100) {
        this.addError('title', 'Title must not exceed 100 characters');
      }
    }

    // Validate price
    if ('price' in data && data.price !== undefined) {
      if (typeof data.price !== 'number' || isNaN(data.price)) {
        this.addError('price', 'Price must be a valid number');
      } else if (!this.isPositiveNumber(data.price)) {
        this.addError('price', 'Price must be greater than 0');
      }
    }

    // Validate stock_quantity
    if ('stock_quantity' in data && data.stock_quantity !== undefined) {
      if (!Number.isInteger(data.stock_quantity)) {
        this.addError('stock_quantity', 'Stock quantity must be an integer');
      } else if (!this.isNonNegativeNumber(data.stock_quantity)) {
        this.addError('stock_quantity', 'Stock quantity must be 0 or greater');
      }
    }

    // Validate category
    if ('category' in data && data.category !== undefined) {
      if (!this.isNotEmpty(data.category)) {
        this.addError('category', 'Category is required');
      } else if (!Object.values(ProductCategory).includes(data.category)) {
        this.addError('category', 'Category must be one of: ELECTRONICS, FASHION, HOME, OTHER');
      }
    }

    return !this.hasErrors();
  }

  public validateCreate(data: CreateProductDTO): boolean {
    this.clearErrors();
    
    // For create operations, all fields are required
    const requiredFields: (keyof CreateProductDTO)[] = ['supplier_id', 'title', 'price', 'stock_quantity', 'category'];
    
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

  public validateUpdate(data: UpdateProductDTO): boolean {
    // For update operations, at least one field must be provided
    const hasAnyField = Object.values(data).some(value => value !== undefined && value !== null);
    
    if (!hasAnyField) {
      this.addError('general', 'At least one field must be provided for update');
      return false;
    }

    return this.validate(data);
  }

  public validateStockUpdate(stockQuantity: number): boolean {
    this.clearErrors();

    if (!Number.isInteger(stockQuantity)) {
      this.addError('stock_quantity', 'Stock quantity must be an integer');
    } else if (!this.isNonNegativeNumber(stockQuantity)) {
      this.addError('stock_quantity', 'Stock quantity must be 0 or greater');
    }

    return !this.hasErrors();
  }
}
