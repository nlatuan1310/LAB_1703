# HƯỚNG DẪN TEST API INVENTORY TRONG POSTMAN

## Bước 1: Cài đặt Postman
1. Tải Postman từ https://www.postman.com/downloads/
2. Cài đặt và mở ứng dụng

## Bước 2: Import Collection
1. Mở Postman
2. Click "File" → "Import"
3. Chọn file: `Postman_Inventory_API.json` trong folder project
4. Collection sẽ được import với tên "Inventory Management API"

## Bước 3: Kiểm tra Server Đang Chạy
- Mở terminal/PowerShell
- Chạy: `npm start` tại folder d:\LAB15032026_2
- Kiểm tra xem server đang chạy trên http://localhost:3000

## Bước 4: Test Flow

### Test Case 1: Tạo Category
**Request:** POST http://localhost:3000/api/v1/categories
```json
{
  "name": "Electronics",
  "description": "Electronic products"
}
```
**Response:** 
```json
{
  "_id": "{{CATEGORY_ID}}",
  "name": "Electronics",
  "description": "Electronic products",
  "createdAt": "2024-03-17T...",
  "updatedAt": "2024-03-17T..."
}
```
**Lưu CATEGORY_ID vào environment variable**

---

### Test Case 2: Tạo Product
**Request:** POST http://localhost:3000/api/v1/products
```json
{
  "title": "Laptop Dell XPS",
  "price": 1200,
  "description": "High performance laptop",
  "category": "{{CATEGORY_ID}}",
  "images": ["https://i.imgur.com/ZANVnHE.jpeg"]
}
```
**Response:**
```json
{
  "_id": "{{PRODUCT_ID}}",
  "title": "Laptop Dell XPS",
  "slug": "laptop-dell-xps",
  "price": 1200,
  "description": "High performance laptop",
  "category": "{{CATEGORY_ID}}",
  "images": ["https://i.imgur.com/ZANVnHE.jpeg"],
  "isDeleted": false,
  "createdAt": "2024-03-17T...",
  "updatedAt": "2024-03-17T..."
}
```
**LƯU Ý:** Khi product được tạo, inventory sẽ được tạo tự động.
**Lưu PRODUCT_ID vào environment variable**

---

### Test Case 3: Lấy Tất Cả Inventories
**Request:** GET http://localhost:3000/api/v1/inventory
**Response:**
```json
[
  {
    "_id": "{{INVENTORY_ID}}",
    "product": {
      "_id": "{{PRODUCT_ID}}",
      "title": "Laptop Dell XPS",
      "price": 1200,
      "description": "High performance laptop"
    },
    "stock": 0,
    "reserved": 0,
    "soldCount": 0,
    "createdAt": "2024-03-17T...",
    "updatedAt": "2024-03-17T..."
  }
]
```
**Lưu INVENTORY_ID vào environment variable**

---

### Test Case 4: Lấy Inventory by ID
**Request:** GET http://localhost:3000/api/v1/inventory/{{INVENTORY_ID}}
**Response:** Chi tiết inventory với product info

---

### Test Case 5: Thêm Stock (+10)
**Request:** POST http://localhost:3000/api/v1/inventory/add-stock
```json
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 10
}
```
**Expected Response:**
```json
{
  "message": "Add stock thanh cong",
  "inventory": {
    "_id": "{{INVENTORY_ID}}",
    "product": "{{PRODUCT_ID}}",
    "stock": 10,
    "reserved": 0,
    "soldCount": 0,
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

---

### Test Case 6: Giảm Stock (-5)
**Request:** POST http://localhost:3000/api/v1/inventory/remove-stock
```json
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 5
}
```
**Expected Response:**
```json
{
  "message": "Remove stock thanh cong",
  "inventory": {
    "stock": 5,
    "reserved": 0,
    "soldCount": 0
  }
}
```

---

### Test Case 7: Đặt Hàng Reservation (+3)
**Request:** POST http://localhost:3000/api/v1/inventory/reservation
```json
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 3
}
```
**Expected Response:**
```json
{
  "message": "Dat hang thanh cong",
  "inventory": {
    "stock": 2,
    "reserved": 3,
    "soldCount": 0
  }
}
```
**Lưu Ý:** Stock giảm từ 5 → 2, Reserved tăng từ 0 → 3

---

### Test Case 8: Xác Nhận Bán Hàng / Sold (+2)
**Request:** POST http://localhost:3000/api/v1/inventory/sold
```json
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 2
}
```
**Expected Response:**
```json
{
  "message": "Ban hang thanh cong",
  "inventory": {
    "stock": 2,
    "reserved": 1,
    "soldCount": 2
  }
}
```
**Lưu Ý:** Reserved giảm từ 3 → 1, SoldCount tăng từ 0 → 2

---

### Test Case 9: Xác Nhận Trạng Thái Cuối Cùng
**Request:** GET http://localhost:3000/api/v1/inventory/{{INVENTORY_ID}}

**Expected Final State:**
```json
{
  "_id": "{{INVENTORY_ID}}",
  "product": {
    "_id": "{{PRODUCT_ID}}",
    "title": "Laptop Dell XPS",
    ...
  },
  "stock": 2,           // Still available
  "reserved": 1,        // Still reserved
  "soldCount": 2,       // Sold count
  "createdAt": "...",
  "updatedAt": "..."
}
```

---

## Bước 5: Lưu Collection và Chụp Screenshots

1. **Trong Postman**, clickSave Request để lưu các requests
2. Chạy từng request theo thứ tự và chụp ảnh response
3. File lưu tại: `src/screenshots/` hoặc tạo folder `postman_results/`

---

## Các Biến Môi Trường (Environment Variables) trong Postman

Thiết lập các variable này trong Postman:
- `CATEGORY_ID`: ID của category vừa tạo
- `PRODUCT_ID`: ID của product vừa tạo  
- `INVENTORY_ID`: ID của inventory tương ứng

**Cách thiết lập:**
1. Click "Environments" ở góc trái
2. Click "+" để tạo environment mới
3. Đặt tên: "Inventory Test"
4. Thêm 3 variable trên
5. Click "Save"
6. Chọn environment này trước khi chạy requests

---

## Lưu Ý Quan Trọng

✅ **Validation kiểm tra:**
- Quantity phải > 0
- Product phải tồn tại
- Stock phải đủ trước khi remove/reservation
- Reserved phải đủ trước khi sold

❌ **Error Cases (để test):**

### 1. Stock không đủ
```json
POST /api/v1/inventory/remove-stock
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 50  // Lớn hơn stock hiện tại
}
```
**Response:** 
```json
{
  "message": "Stock khong du. Stock hien tai: 2"
}
```

### 2. Reserved không đủ
```json
POST /api/v1/inventory/sold
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 10  // Lớn hơn reserved hiện tại
}
```
**Response:**
```json
{
  "message": "Reserved khong du de ban. Reserved hien tai: 1"
}
```

### 3. Invalid Product ID
```json
POST /api/v1/inventory/add-stock
{
  "product": "invalid-id",
  "quantity": 5
}
```
**Response:** Error message

---

## Công Thức Tính Toán Logic

**Khởi tạo:** stock=0, reserved=0, soldCount=0

**Quá trình:**
1. Add Stock(10): stock=10, reserved=0, soldCount=0
2. Remove Stock(5): stock=5, reserved=0, soldCount=0
3. Reservation(3): stock=2, reserved=3, soldCount=0
4. Sold(2): stock=2, reserved=1, soldCount=2

**Công thức:**
- AddStock: stock += quantity
- RemoveStock: stock -= quantity (need: stock >= quantity)
- Reservation: stock -= quantity, reserved += quantity (need: stock >= quantity)
- Sold: reserved -= quantity, soldCount += quantity (need: reserved >= quantity)
