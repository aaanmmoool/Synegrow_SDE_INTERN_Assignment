# Dropshipping API

A REST API for managing Suppliers and their Inventory Products in a minimal dropshipping setup. Built with TypeScript, Express.js, TypeORM, and MySQL.

## Features

- **Supplier Management**: Create, read, update, and delete suppliers
- **Product Management**: Create, read, update, and delete products
- **Custom Validation**: Reusable validation classes with comprehensive error handling
- **Database Relations**: One-to-many relationship between suppliers and products
- **Analytics**: Supplier-level analytics (total products, total stock)
- **Filtering**: Product filtering by category
- **Type Safety**: Full TypeScript support with interfaces and DTOs

## Tech Stack

- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: TypeORM
- **Validation**: Custom validation classes
- **Testing**: Jest
- **Environment**: Node.js

## Database Schema

### Suppliers Table
- `id` (Primary Key, Auto Increment)
- `name` (String, required, min 2 chars)
- `email` (Unique, must be valid)
- `phone` (10 digits, starts with 7–9)
- `country` (Enum: US, CA, UK, DE, FR, IT, ES, AU, JP, CN, OTHER)
- `created_at` (timestamp)

### Products Table
- `id` (Primary Key, Auto Increment)
- `supplier_id` (FK → Supplier)
- `title` (String, required, max 100 chars)
- `price` (Decimal, > 0)
- `stock_quantity` (Integer, >= 0)
- `category` (Enum: ELECTRONICS, FASHION, HOME, OTHER)
- `created_at` (timestamp)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dropshipping-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Update the `.env` file with your database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USERNAME=your_username
   DB_PASSWORD=your_password
   DB_DATABASE=dropshipping_db
   PORT=3000
   NODE_ENV=development
   ```

4. **Set up the database**
   - Create a MySQL database named `dropshipping_db`
   - Run migrations:
     ```bash
     npm run migration:run
     ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   The API will be available at `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /health` - Check if the API is running

### Suppliers

#### Create Supplier
- **POST** `/api/suppliers`
- **Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "country": "US"
  }
  ```

#### Get All Suppliers
- **GET** `/api/suppliers`
- Returns all suppliers with their products

#### Get Supplier by ID
- **GET** `/api/suppliers/:id`
- Returns supplier details with products

#### Update Supplier
- **PUT** `/api/suppliers/:id`
- **Body** (all fields optional):
  ```json
  {
    "name": "Jane Doe",
    "email": "jane@example.com",
    "phone": "9876543210",
    "country": "CA"
  }
  ```

#### Delete Supplier
- **DELETE** `/api/suppliers/:id`

#### Get Supplier Analytics
- **GET** `/api/suppliers/analytics`
- Returns analytics for all suppliers (total products, total stock)

### Products

#### Create Product
- **POST** `/api/products`
- **Body**:
  ```json
  {
    "supplier_id": 1,
    "title": "Laptop Computer",
    "price": 999.99,
    "stock_quantity": 50,
    "category": "ELECTRONICS"
  }
  ```

#### Get All Products
- **GET** `/api/products`
- **Query Parameters**:
  - `category` (optional): Filter by category (ELECTRONICS, FASHION, HOME, OTHER)
- Example: `GET /api/products?category=ELECTRONICS`

#### Get Product by ID
- **GET** `/api/products/:id`
- Returns product details with supplier information

#### Update Product
- **PUT** `/api/products/:id`
- **Body** (all fields optional):
  ```json
  {
    "title": "Updated Product Name",
    "price": 1299.99,
    "stock_quantity": 75,
    "category": "ELECTRONICS"
  }
  ```

#### Update Stock Quantity
- **PATCH** `/api/products/:id/stock`
- **Body**:
  ```json
  {
    "stock_quantity": 100
  }
  ```

#### Delete Product
- **DELETE** `/api/products/:id`

## Example API Requests

### Create a Supplier
```bash
curl -X POST http://localhost:3000/api/suppliers \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tech Supplier Inc",
    "email": "contact@techsupplier.com",
    "phone": "9876543210",
    "country": "US"
  }'
```

### Create a Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "supplier_id": 1,
    "title": "Gaming Laptop",
    "price": 1299.99,
    "stock_quantity": 25,
    "category": "ELECTRONICS"
  }'
```

### Get All Products with Filter
```bash
curl "http://localhost:3000/api/products?category=ELECTRONICS"
```

### Update Stock Quantity
```bash
curl -X PATCH http://localhost:3000/api/products/1/stock \
  -H "Content-Type: application/json" \
  -d '{
    "stock_quantity": 30
  }'
```

### Get Supplier Analytics
```bash
curl http://localhost:3000/api/suppliers/analytics
```

## Response Format

All API responses follow this format:

```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "errors": []
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "email",
      "message": "Email must be a valid email address"
    }
  ]
}
```

## Validation Rules

### Supplier Validation
- **name**: Required, minimum 2 characters
- **email**: Required, must be valid email format, unique
- **phone**: Required, exactly 10 digits, must start with 7-9
- **country**: Required, must be valid country enum value

### Product Validation
- **supplier_id**: Required, must be positive integer
- **title**: Required, maximum 100 characters
- **price**: Required, must be greater than 0
- **stock_quantity**: Required, must be 0 or greater, must be integer
- **category**: Required, must be valid category enum value

## Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

The test suite includes comprehensive unit tests for all validation classes.

## Database Migrations

Generate a new migration:
```bash
npm run migration:generate -- -n MigrationName
```

Run migrations:
```bash
npm run migration:run
```

Revert last migration:
```bash
npm run migration:revert
```

## Project Structure

```
src/
├── config/
│   └── database.ts          # Database configuration
├── controllers/
│   ├── SupplierController.ts
│   └── ProductController.ts
├── entities/
│   ├── Supplier.ts
│   └── Product.ts
├── migrations/
│   ├── CreateSuppliersTable.ts
│   └── CreateProductsTable.ts
├── routes/
│   ├── supplierRoutes.ts
│   └── productRoutes.ts
├── services/
│   ├── SupplierService.ts
│   └── ProductService.ts
├── types/
│   └── index.ts             # TypeScript interfaces and DTOs
├── validators/
│   ├── BaseValidator.ts
│   ├── SupplierValidator.ts
│   ├── ProductValidator.ts
│   └── __tests__/
│       ├── SupplierValidator.test.ts
│       └── ProductValidator.test.ts
└── index.ts                 # Main application file
```

## Error Handling

The API includes comprehensive error handling:
- **400 Bad Request**: Validation errors
- **404 Not Found**: Resource not found
- **500 Internal Server Error**: Server errors

All errors return structured responses with appropriate HTTP status codes and error messages.

## Extensibility

The codebase is designed for easy extensibility:
- **New Entities**: Add new entities by creating entity files and corresponding services/controllers
- **New Validation Rules**: Extend the BaseValidator class for custom validation logic
- **New Endpoints**: Add new routes and controller methods following the existing patterns
- **Database Changes**: Use TypeORM migrations for schema changes

## License

MIT License
#   S y n e g r o w _ S D E _ I N T E R N _ A s s i g n m e n t 
 
 