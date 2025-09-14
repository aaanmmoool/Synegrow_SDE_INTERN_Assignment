import { Request, Response } from 'express';
import { SupplierService } from '../services/SupplierService';
import { SupplierValidator } from '../validators/SupplierValidator';
import { CreateSupplierDTO, UpdateSupplierDTO, ApiResponse } from '../types';

export class SupplierController {
  private supplierService: SupplierService;
  private supplierValidator: SupplierValidator;

  constructor() {
    this.supplierService = new SupplierService();
    this.supplierValidator = new SupplierValidator();
  }

  public createSupplier = async (req: Request, res: Response): Promise<void> => {
    try {
      const data: CreateSupplierDTO = req.body;

      if (!this.supplierValidator.validateCreate(data)) {
        const response: ApiResponse = {
          success: false,
          errors: this.supplierValidator.getErrors()
        };
        res.status(400).json(response);
        return;
      }

      // Check if email already exists
      const existingSupplier = await this.supplierService.getSupplierByEmail(data.email);
      if (existingSupplier) {
        const response: ApiResponse = {
          success: false,
          errors: [{ field: 'email', message: 'Email already exists' }]
        };
        res.status(400).json(response);
        return;
      }

      const supplier = await this.supplierService.createSupplier(data);
      const response: ApiResponse = {
        success: true,
        data: supplier,
        message: 'Supplier created successfully'
      };
      res.status(201).json(response);
    } catch (error) {
      console.error('Error creating supplier:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public getAllSuppliers = async (req: Request, res: Response): Promise<void> => {
    try {
      const suppliers = await this.supplierService.getAllSuppliers();
      const response: ApiResponse = {
        success: true,
        data: suppliers,
        message: 'Suppliers retrieved successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error fetching suppliers:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public getSupplierById = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse = {
          success: false,
          errors: [{ field: 'id', message: 'Invalid supplier ID' }]
        };
        res.status(400).json(response);
        return;
      }

      const supplier = await this.supplierService.getSupplierById(id);
      
      if (!supplier) {
        const response: ApiResponse = {
          success: false,
          message: 'Supplier not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: supplier,
        message: 'Supplier retrieved successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error fetching supplier:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public updateSupplier = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const data: UpdateSupplierDTO = req.body;

      if (isNaN(id)) {
        const response: ApiResponse = {
          success: false,
          errors: [{ field: 'id', message: 'Invalid supplier ID' }]
        };
        res.status(400).json(response);
        return;
      }

      if (!this.supplierValidator.validateUpdate(data)) {
        const response: ApiResponse = {
          success: false,
          errors: this.supplierValidator.getErrors()
        };
        res.status(400).json(response);
        return;
      }

      // Check if email already exists (if email is being updated)
      if (data.email) {
        const existingSupplier = await this.supplierService.getSupplierByEmail(data.email);
        if (existingSupplier && existingSupplier.id !== id) {
          const response: ApiResponse = {
            success: false,
            errors: [{ field: 'email', message: 'Email already exists' }]
          };
          res.status(400).json(response);
          return;
        }
      }

      const supplier = await this.supplierService.updateSupplier(id, data);
      
      if (!supplier) {
        const response: ApiResponse = {
          success: false,
          message: 'Supplier not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse = {
        success: true,
        data: supplier,
        message: 'Supplier updated successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error updating supplier:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public deleteSupplier = async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      
      if (isNaN(id)) {
        const response: ApiResponse = {
          success: false,
          errors: [{ field: 'id', message: 'Invalid supplier ID' }]
        };
        res.status(400).json(response);
        return;
      }

      const deleted = await this.supplierService.deleteSupplier(id);
      
      if (!deleted) {
        const response: ApiResponse = {
          success: false,
          message: 'Supplier not found'
        };
        res.status(404).json(response);
        return;
      }

      const response: ApiResponse = {
        success: true,
        message: 'Supplier deleted successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error deleting supplier:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };

  public getSupplierAnalytics = async (req: Request, res: Response): Promise<void> => {
    try {
      const analytics = await this.supplierService.getSupplierAnalytics();
      const response: ApiResponse = {
        success: true,
        data: analytics,
        message: 'Supplier analytics retrieved successfully'
      };
      res.status(200).json(response);
    } catch (error) {
      console.error('Error fetching supplier analytics:', error);
      const response: ApiResponse = {
        success: false,
        message: 'Internal server error'
      };
      res.status(500).json(response);
    }
  };
}
