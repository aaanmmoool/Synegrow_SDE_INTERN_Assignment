import { Request, Response } from 'express';
import { ProductService } from '../services/ProductService';
import { ProductValidator } from '../validators/ProductValidator';
import { CreateProductDTO, UpdateProductDTO, ApiResponse, ProductCategory } from '../types';

export class ProductController {
  private productService: ProductService;
  private productValidator: ProductValidator;

  constructor() {
    this.productService = new ProductService();
    this.productValidator = new ProductValidator();
  }

  public createProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const data: CreateProductDTO = req.body;

      if (!this.productValidator.validateCreate(data)) {
        const response: ApiResponse = {
          success: false,
          errors: this.productValidator.getErrors()
        };
        res.status(400).json(response);
        return;
      }

      const product = await this.productService.createProduct(data);
      const response: ApiResponse = {
        success: true,
        data: product,
        message: 'Product created successfully'
      };
      res.status(201).json(response);
    } catch (error) {
      console.error('Error creating product:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public getAllProducts = async (req: Request, res: Response): Promise<void> => {
    try {
      const category = req.query.category as ProductCategory;
      const products = await this.productService.getAllProducts(category);
      const response: ApiResponse = {
        success: true,
        data: products,
        message: 'Products retrieved successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error fetching products:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public getProductById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse = {
          success: false,
          errors: [{ field: 'id', message: 'Invalid product ID' }]
        };
        res.status(400).json(response);
        return;
      }

      const product = await this.productService.getProductById(id);
      
      if (!product) {
        const response: ApiResponse = {
          success: false,
          message: 'Product not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: product,
        message: 'Product retrieved successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error fetching product:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public updateProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const data: UpdateProductDTO = req.body;

      if (isNaN(id)) {
        const response: ApiResponse = {
          success: false,
          errors: [{ field: 'id', message: 'Invalid product ID' }]
        };
        res.status(400).json(response);
        return;
      }

      if (!this.productValidator.validateUpdate(data)) {
        const response: ApiResponse = {
          success: false,
          errors: this.productValidator.getErrors()
        };
        res.status(400).json(response);
        return;
      }

      const product = await this.productService.updateProduct(id, data);
      
      if (!product) {
        const response: ApiResponse = {
          success: false,
          message: 'Product not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: product,
        message: 'Product updated successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error updating product:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public updateStockQuantity = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const { stock_quantity } = req.body;

      if (isNaN(id)) {
        const response: ApiResponse = {
          success: false,
          errors: [{ field: 'id', message: 'Invalid product ID' }]
        };
        res.status(400).json(response);
        return;
      }

      if (!this.productValidator.validateStockUpdate(stock_quantity)) {
        const response: ApiResponse = {
          success: false,
          errors: this.productValidator.getErrors()
        };
        res.status(400).json(response);
        return;
      }

      const product = await this.productService.updateStockQuantity(id, stock_quantity);
      
      if (!product) {
        const response: ApiResponse = {
          success: false,
          message: 'Product not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: product,
        message: 'Stock quantity updated successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error updating stock quantity:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public deleteProduct = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse = {
          success: false,
          errors: [{ field: 'id', message: 'Invalid product ID' }]
        };
        res.status(400).json(response);
        return;
      }

      const deleted = await this.productService.deleteProduct(id);
      
      if (!deleted) {
        const response: ApiResponse = {
          success: false,
          message: 'Product not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse = {
        success: true,
        message: 'Product deleted successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error deleting product:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };
}
