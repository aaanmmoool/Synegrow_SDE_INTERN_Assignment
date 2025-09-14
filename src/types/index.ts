import { Country } from '../entities/Supplier';
import { ProductCategory } from '../entities/Product';

// Re-export enums for easier imports
export { Country, ProductCategory };

export interface CreateSupplierDTO {
  name: string;
  email: string;
  phone: string;
  country: Country;
}

export interface UpdateSupplierDTO {
  name?: string;
  email?: string;
  phone?: string;
  country?: Country;
}

export interface CreateProductDTO {
  supplier_id: number;
  title: string;
  price: number;
  stock_quantity: number;
  category: ProductCategory;
}

export interface UpdateProductDTO {
  title?: string;
  price?: number;
  stock_quantity?: number;
  category?: ProductCategory;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: ValidationError[];
}

export interface SupplierWithProducts {
  id: number;
  name: string;
  email: string;
  phone: string;
  country: Country;
  created_at: Date;
  products: Array<{
    id: number;
    title: string;
    price: number;
    stock_quantity: number;
    category: ProductCategory;
    created_at: Date;
  }>;
}

export interface ProductWithSupplier {
  id: number;
  supplier_id: number;
  title: string;
  price: number;
  stock_quantity: number;
  category: ProductCategory;
  created_at: Date;
  supplier: {
    id: number;
    name: string;
    email: string;
    phone: string;
    country: Country;
  };
}

export interface SupplierAnalytics {
  id: number;
  name: string;
  email: string;
  total_products: number;
  total_stock: number;
}
