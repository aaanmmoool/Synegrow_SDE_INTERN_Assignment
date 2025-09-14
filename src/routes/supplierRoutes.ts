import { Router } from 'express';
import { SupplierController } from '../controllers/SupplierController';

const router = Router();
const supplierController = new SupplierController();

// Supplier routes
router.post('/', supplierController.createSupplier);
router.get('/', supplierController.getAllSuppliers);
router.get('/analytics', supplierController.getSupplierAnalytics);
router.get('/:id', supplierController.getSupplierById);
router.put('/:id', supplierController.updateSupplier);
router.delete('/:id', supplierController.deleteSupplier);

export default router;
