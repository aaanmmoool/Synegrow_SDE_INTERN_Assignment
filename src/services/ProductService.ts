import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { Product } from '../entities/Product';
import { CreateProductDTO, UpdateProductDTO, ProductWithSupplier, ProductCategory } from '../types';

export class ProductService {
  private productRepository: Repository<Product>;

  constructor() {
    this.productRepository = AppDataSource.getRepository(Product);
  }

  async createProduct(data: CreateProductDTO): Promise<Product> {
    const product = this.productRepository.create(data);
    return await this.productRepository.save(product);
  }

  async getAllProducts(category?: ProductCategory): Promise<ProductWithSupplier[]> {
    const query = this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.supplier', 'supplier')
      .orderBy('product.created_at', 'DESC');

    if (category) {
      query.andWhere('product.category = :category', { category });
    }

    const products = await query.getMany();

    return products.map(product => ({
      id: product.id,
      supplier_id: product.supplier_id,
      title: product.title,
      price: product.price,
      stock_quantity: product.stock_quantity,
      category: product.category,
      created_at: product.created_at,
      supplier: {
        id: product.supplier.id,
        name: product.supplier.name,
        email: product.supplier.email,
        phone: product.supplier.phone,
        country: product.supplier.country
      }
    }));
  }

  async getProductById(id: number): Promise<ProductWithSupplier | null> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['supplier']
    });

    if (!product) {
      return null;
    }

    return {
      id: product.id,
      supplier_id: product.supplier_id,
      title: product.title,
      price: product.price,
      stock_quantity: product.stock_quantity,
      category: product.category,
      created_at: product.created_at,
      supplier: {
        id: product.supplier.id,
        name: product.supplier.name,
        email: product.supplier.email,
        phone: product.supplier.phone,
        country: product.supplier.country
      }
    };
  }

  async updateProduct(id: number, data: UpdateProductDTO): Promise<Product | null> {
    const product = await this.productRepository.findOne({ where: { id } });
    
    if (!product) {
      return null;
    }

    Object.assign(product, data);
    return await this.productRepository.save(product);
  }

  async updateStockQuantity(id: number, stockQuantity: number): Promise<Product | null> {
    const product = await this.productRepository.findOne({ where: { id } });
    
    if (!product) {
      return null;
    }

    product.stock_quantity = stockQuantity;
    return await this.productRepository.save(product);
  }

  async deleteProduct(id: number): Promise<boolean> {
    const result = await this.productRepository.delete(id);
    return result.affected !== 0;
  }

  async getProductsBySupplier(supplierId: number): Promise<Product[]> {
    return await this.productRepository.find({
      where: { supplier_id: supplierId },
      order: { created_at: 'DESC' }
    });
  }
}
