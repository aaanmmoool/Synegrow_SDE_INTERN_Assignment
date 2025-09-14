import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Product } from './Product';

export enum Country {
  US = 'US',
  CA = 'CA',
  UK = 'UK',
  DE = 'DE',
  FR = 'FR',
  IT = 'IT',
  ES = 'ES',
  AU = 'AU',
  JP = 'JP',
  CN = 'CN',
  OTHER = 'OTHER'
}

@Entity('suppliers')
export class Supplier {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 255 })
  name!: string;

  @Column({ unique: true, length: 255 })
  email!: string;

  @Column({ length: 10 })
  phone!: string;

  @Column({ type: 'enum', enum: Country })
  country!: Country;

  @CreateDateColumn()
  created_at!: Date;

  @OneToMany(() => Product, product => product.supplier)
  products!: Product[];
}
