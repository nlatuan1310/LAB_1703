# 📦 Inventory Management System

## 🎯 Overview
This project implements a complete Inventory Management System for an e-commerce platform with comprehensive stock tracking, reservation management, and sales tracking capabilities.

## ✨ Features

### Core Components
- **Product Management**: Create, read, update products with categories
- **Inventory Tracking**: Real-time stock level management
- **Reservation System**: Track reserved items separate from available stock
- **Sales Tracking**: Monitor sold units with timestamp tracking

### Key Capabilities
1. **Auto-create Inventory**: When a product is created, inventory is automatically generated with initial stock=0
2. **Stock Management**:
   - Add Stock: Increase available inventory
   - Remove Stock: Decrease available inventory (with validation)
3. **Order Management**:
   - Reservation: Move items from stock to reserved state
   - Sold: Move items from reserved to sold count
4. **Data Consistency**: All operations maintain data integrity with validation

## 🛠️ Tech Stack
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ODM
- **Package Manager**: npm
- **Development**: Nodemon for hot reload
- **Testing**: Postman for API testing

## 📁 Project Structure
```
LAB15032026_2/
├── controllers/
│   ├── inventory.js          # Inventory business logic
│   └── users.js
├── routes/
│   ├── inventory.js          # Inventory API endpoints
│   ├── products.js           # Modified for auto-inventory
│   └── ...
├── schemas/
│   ├── inventory.js          # Inventory data model
│   ├── products.js
│   └── ...
├── app.js                    # Express app configuration
├── .env                      # Environment variables
├── package.json
├── test-api.ps1              # PowerShell test script
├── Postman_Inventory_API.json # Postman collection
├── POSTMAN_TEST_GUIDE.md     # Postman testing guide
└── API_TEST_RESULTS.md       # Detailed test results
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local or Atlas connection)
- Postman (for API testing)

### Installation

1. **Clone Repository**
```bash
git clone <repository-url>
cd LAB15032026_2
```

2. **Install Dependencies**
```bash
npm install
```

3. **Configure Environment**
Create `.env` file:
```bash
MONGO_URI=mongodb://localhost:27017/inventory_db
NODE_ENV=development
```

For MongoDB Atlas:
```bash
MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>
```

4. **Start Server**
```bash
npm start
```
Server runs on `http://localhost:3000`

## 📚 API Documentation

### Inventory Endpoints

#### 1. Get All Inventories
```
GET /api/v1/inventory
```
Returns list of all inventories with product information populated.

**Response**:
```json
[
  {
    "_id": "inventory_id",
    "product": { product details },
    "stock": 10,
    "reserved": 2,
    "soldCount": 5
  }
]
```

#### 2. Get Inventory by ID
```
GET /api/v1/inventory/:id
```
Returns specific inventory with full product details (populate/join).

#### 3. Add Stock
```
POST /api/v1/inventory/add-stock
```
**Body**:
```json
{
  "product": "product_id",
  "quantity": 10
}
```

#### 4. Remove Stock
```
POST /api/v1/inventory/remove-stock
```
**Body**:
```json
{
  "product": "product_id",
  "quantity": 5
}
```
**Validation**: Stock must be >= quantity

#### 5. Reservation
```
POST /api/v1/inventory/reservation
```
**Body**:
```json
{
  "product": "product_id",
  "quantity": 3
}
```
**Effect**: Decreases stock, increases reserved
**Validation**: Stock must be >= quantity

#### 6. Sold
```
POST /api/v1/inventory/sold
```
**Body**:
```json
{
  "product": "product_id",
  "quantity": 2
}
```
**Effect**: Decreases reserved, increases soldCount
**Validation**: Reserved must be >= quantity

## 💾 Data Model

### Inventory Schema
```javascript
{
  product: {
    type: ObjectId,
    ref: 'product',
    required: true,
    unique: true
  },
  stock: {
    type: Number,
    min: 0,
    default: 0
  },
  reserved: {
    type: Number,
    min: 0,
    default: 0
  },
  soldCount: {
    type: Number,
    min: 0,
    default: 0
  },
  timestamps: true
}
```

## 🧪 Testing

### Using PowerShell Script
```bash
powershell -ExecutionPolicy Bypass -File test-api.ps1
```
This will run all 9 test cases automatically and display results.

### Using Postman
1. Import `Postman_Inventory_API.json`
2. Set environment variables
3. Run requests sequentially
4. Verify responses and screenshots

### Test Cases
- ✅ Create Category
- ✅ Create Product (auto-creates inventory)
- ✅ Get All Inventories
- ✅ Get Inventory by ID (with product join)
- ✅ Add Stock
- ✅ Remove Stock
- ✅ Reservation
- ✅ Sold
- ✅ Final State Verification

**Test Results**: See [API_TEST_RESULTS.md](API_TEST_RESULTS.md)

## 📊 Inventory Flow Example

```
Order Processing Flow:

1. Product Created
   └─ Inventory Auto-Created: stock=0, reserved=0, soldCount=0

2. Add Stock Received
   └─ stock=10, reserved=0, soldCount=0

3. Remove Damaged Items
   └─ stock=5, reserved=0, soldCount=0

4. Customer Places Order (Reserve)
   └─ stock=2, reserved=3, soldCount=0

5. Order Shipped (Sold)
   └─ stock=2, reserved=1, soldCount=2
```

## 🔒 Error Handling

### Validation Errors
- **Quantity <= 0**: "Quantity phai lon hon 0"
- **Stock Insufficient**: "Stock khong du. Stock hien tai: X"
- **Product Not Found**: "Product khong ton tai"
- **Reserved Insufficient**: "Reserved khong du de ban. Reserved hien tai: X"

## 📝 Git History
```bash
$ git log --oneline

7413d63 docs: add comprehensive API test results
c455ee1 Initial commit: Add inventory management system
```

View full commit details:
```bash
$ git show <commit_hash>
```

## 🤝 Contributing
1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and test
3. Commit with descriptive message
4. Push and create pull request

## 📄 Documentation Files
- [POSTMAN_TEST_GUIDE.md](POSTMAN_TEST_GUIDE.md) - Detailed Postman testing guide
- [API_TEST_RESULTS.md](API_TEST_RESULTS.md) - Complete test results and validation
- [README.md](README.md) - This file

## ✅ Quality Checklist
- ✅ All CRUD operations implemented
- ✅ Business logic validated and tested
- ✅ Error handling with meaningful messages
- ✅ Database relationships properly managed
- ✅ API documentation complete
- ✅ Test cases automated
- ✅ Git version control established
- ✅ Postman collection created

## 🎓 Key Learnings

### Implemented Patterns
1. **Auto-relationship Creation**: Product creation automatically creates related inventory
2. **State Machine Logic**: Inventory follows specific state transitions (stock → reserved → sold)
3. **Validation Layer**: Multiple checks ensure data consistency
4. **RESTful Design**: Standard HTTP methods and status codes
5. **Error First**: Comprehensive error handling and messaging

### Business Rules
- Stock can only be decreased if sufficient quantity available
- Reserved items can only be sold if reservation quantity sufficient
- All operations are atomic (either fully complete or fully fail)
- Inventory automatically created/destroyed with products

## 📞 Support
For issues or questions, refer to the test documentation or check error messages returned by API.

## 📅 Project Timeline
- **Created**: 17/03/2026
- **Initial Implementation**: Complete ✅
- **API Testing**: Complete ✅
- **Git Version Control**: Active ✅

---

**Status**: ✅ Production Ready

Made with ❤️ for e-commerce inventory management
