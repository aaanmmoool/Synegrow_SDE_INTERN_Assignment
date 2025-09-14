import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { Supplier } from '../entities/Supplier';
import { CreateSupplierDTO, UpdateSupplierDTO, SupplierWithProducts, SupplierAnalytics } from '../types';

export class SupplierService {
  private supplierRepository: Repository<Supplier>;

  constructor() {
    this.supplierRepository = AppDataSource.getRepository(Supplier);
  }

  async createSupplier(data: CreateSupplierDTO): Promise<Supplier> {
    const supplier = this.supplierRepository.create(data);
    return await this.supplierRepository.save(supplier);
  }

  async getAllSuppliers(): Promise<Supplier[]> {
    return await this.supplierRepository.find({
      relations: ['products'],
      order: { created_at: 'DESC' }
    });
  }

  async getSupplierById(id: number): Promise<SupplierWithProducts | null> {
    const supplier = await this.supplierRepository.findOne({
      where: { id },
      relations: ['products'],
      order: { products: { created_at: 'DESC' } }
    });

    if (!supplier) {
      return null;
    }

    return {
      id: supplier.id,
      name: supplier.name,
      email: supplier.email,
      phone: supplier.phone,
      country: supplier.country,
      created_at: supplier.created_at,
      products: supplier.products.map(product => ({
        id: product.id,
        title: product.title,
        price: product.price,
        stock_quantity: product.stock_quantity,
        category: product.category,
        created_at: product.created_at
      }))
    };
  }

  async updateSupplier(id: number, data: UpdateSupplierDTO): Promise<Supplier | null> {
    const supplier = await this.supplierRepository.findOne({ where: { id } });
    
    if (!supplier) {
      return null;
    }

    Object.assign(supplier, data);
    return await this.supplierRepository.save(supplier);
  }

  async deleteSupplier(id: number): Promise<boolean> {
    const result = await this.supplierRepository.delete(id);
    return result.affected !== 0;
  }

  async getSupplierAnalytics(): Promise<SupplierAnalytics[]> {
    const suppliers = await this.supplierRepository
      .createQueryBuilder('supplier')
      .leftJoin('supplier.products', 'product')
      .select([
        'supplier.id',
        'supplier.name',
        'supplier.email',
        'COUNT(product.id) as total_products',
        'COALESCE(SUM(product.stock_quantity), 0) as total_stock'
      ])
      .groupBy('supplier.id')
      .orderBy('supplier.name', 'ASC')
      .getRawMany();

    return suppliers.map(supplier => ({
      id: supplier.supplier_id,
      name: supplier.supplier_name,
      email: supplier.supplier_email,
      total_products: parseInt(supplier.total_products),
      total_stock: parseInt(supplier.total_stock)
    }));
  }

  async getSupplierByEmail(email: string): Promise<Supplier | null> {
    return await this.supplierRepository.findOne({ where: { email } });
  }
}
