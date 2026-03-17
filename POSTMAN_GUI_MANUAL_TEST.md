# 🧪 HƯỚNG DẪN TEST TRỰC TIẾP TRÊN POSTMAN GUI

## 📋 Mục Lục
1. Chuẩn bị Postman
2. Import Collection
3. Tạo Environment & Variables
4. Test từng Request (9 bước)
5. Chụp Screenshot
6. Lưu Kết Quả

---

## 🎯 BƯỚC 1: CHUẨN BỊ POSTMAN

### 1.1 Tải & Cài Postman
- Truy cập: https://www.postman.com/downloads/
- Chọn version: Windows / Mac / Linux
- Cài đặt và khởi động Postman

### 1.2 Khởi Động Server Express
```bash
# Mở Terminal/PowerShell
cd d:\LAB15032026_2
npm start
```

Chờ đến khi thấy:
```
connected
```

✅ Server đang chạy trên: `http://localhost:3000`

---

## 📥 BƯỚC 2: IMPORT COLLECTION VÀO POSTMAN

### 2.1 Mở Menu Import
1. Mở Postman
2. Click menu **"File"** (góc trên bên trái)
3. Chọn **"Import"**

### 2.2 Chọn File Collection
1. Tab: **"File"**
2. Click **"Select Files"**
3. Navigate đến: `d:\LAB15032026_2`
4. Chọn file: **`Postman_Inventory_API.json`**
5. Click **"Open"**
6. Click **"Import"**

### 2.3 Xác Nhận Collection Được Import
- Collections Tab (bên trái) → Sẽ thấy: **"Inventory Management API"**
- Bên trong có 9 requests

---

## 🔧 BƯỚC 3: TẠO ENVIRONMENT & VARIABLES

### 3.1 Mở Environments
1. Bên trái menu → Click **"Environments"** (hoặc biểu tượng ⚙️)
2. Click icon **"+"** để tạo environment mới

### 3.2 Tạo Environment "Inventory-Dev"
1. **Name**: `Inventory-Dev`
2. Thêm 3 variables:

```
Variable Name          | Initial Value | Current Value
─────────────────────────────────────────────────────
CATEGORY_ID           |    (trống)    |    (trống)
PRODUCT_ID            |    (trống)    |    (trống)
INVENTORY_ID          |    (trống)    |    (trống)
```

3. Click **"Save"** (nút góc phải trên)

### 3.3 Chọn Environment Vừa Tạo
- Góc trên phải → Dropdown: Chọn **"Inventory-Dev"**
- Status: ✅ Environment "Inventory-Dev" đã được chọn

---

## 🚀 BƯỚC 4: TEST 9 REQUESTS (CHI TIẾT TỪNG BƯỚC)

---

### ✅ REQUEST 1️⃣: CREATE CATEGORY

**Trong Collection Panel:**
1. Collections → Inventory Management API
2. Mở request: **"1. Create Category"**

**Kiểm tra Request:**
- **Method**: POST ✓
- **URL**: `http://localhost:3000/api/v1/categories` ✓
- **Headers**: `Content-Type: application/json` ✓
- **Body** (Raw JSON):
```json
{
  "name": "Electronics",
  "description": "Electronic products"
}
```

**Thực hiện:**
1. Click button **"Send"** (xanh dương, góc phải)
2. Chờ response xuất hiện (dưới)

**✨ Response Mong Đợi (Status 200 OK):**
```json
{
  "name": "Electronics",
  "slug": "electronics",
  "description": "",
  "image": "https://i.imgur.com/ZANVnHE.jpeg",
  "isDeleted": false,
  "_id": "69b8f3ecc8edbdcfa8f538fc",
  "createdAt": "2026-03-17T06:25:48.839Z",
  "updatedAt": "2026-03-17T06:25:48.839Z",
  "__v": 0
}
```

**💾 Lưu ID:**
1. Copy: `_id` value → `69b8f3ecc8edbdcfa8f538fc`
2. Environments → Inventory-Dev
3. Tìm variable: `CATEGORY_ID`
4. **Current Value**: Paste ID
5. Click **"Save"**

**📸 Chụp Ảnh:**
- Capture toàn bộ Postman window
- Lưu tên: `01_create_category.png`

---

### ✅ REQUEST 2️⃣: CREATE PRODUCT (Auto-creates Inventory)

**Mở request:** **"2. Create Product"**

**Kiểm tra Request:**
- **Method**: POST ✓
- **URL**: `http://localhost:3000/api/v1/products` ✓
- **Body** (dùng {{CATEGORY_ID}} từ environment):
```json
{
  "title": "Laptop Dell XPS",
  "price": 1200,
  "description": "High performance laptop",
  "category": "{{CATEGORY_ID}}",
  "images": ["https://i.imgur.com/ZANVnHE.jpeg"]
}
```

**✅ Kiểm tra {{CATEGORY_ID}} được thay thế:**
- Khi bạn nhập `{{CATEGORY_ID}}`, Postman sẽ tự động highlight
- Điều này có nghĩa là variable đã được nhận dạng

**Thực hiện:**
1. Click **"Send"**

**✨ Response Mong Đợi (Status 201 Created):**
```json
{
  "title": "Laptop Dell XPS",
  "slug": "laptop-dell-xps",
  "price": 1200,
  "description": "High performance laptop",
  "images": ["https://i.imgur.com/ZANVnHE.jpeg"],
  "category": "69b8f3ecc8edbdcfa8f538fc",
  "isDeleted": false,
  "_id": "69b8f3ecc8edbdcfa8f538fe",
  "createdAt": "2026-03-17T06:25:48.885Z",
  "updatedAt": "2026-03-17T06:25:48.885Z",
  "__v": 0
}
```

**💾 Lưu ID:**
1. Copy: `_id` → `69b8f3ecc8edbdcfa8f538fe`
2. Environments → Inventory-Dev
3. **PRODUCT_ID** = Paste ID
4. Không cần lưu trực tiếp, Postman auto-save

**📸 Chụp Ảnh:**
- Caption: "Auto-created inventory when product created"
- File: `02_create_product.png`

---

### ✅ REQUEST 3️⃣: GET ALL INVENTORIES

**Mở request:** **"3. Get All Inventories"**

**Kiểm tra:**
- **Method**: GET ✓
- **URL**: `http://localhost:3000/api/v1/inventory` ✓
- **Body**: (trống - GET requests không có body) ✓

**Thực hiện:**
1. Click **"Send"**

**✨ Response Mong Đợi (Status 200 OK):**
```json
[
  {
    "_id": "69b8f3ecc8edbdcfa8f53902",
    "product": {
      "_id": "69b8f3ecc8edbdcfa8f538fe",
      "title": "Laptop Dell XPS",
      "price": 1200,
      "description": "High performance laptop"
    },
    "stock": 0,
    "reserved": 0,
    "soldCount": 0,
    "createdAt": "2026-03-17T06:25:48.909Z",
    "updatedAt": "2026-03-17T06:25:48.909Z",
    "__v": 0
  }
]
```

**💾 Lưu ID:**
1. Copy: `_id` → `69b8f3ecc8edbdcfa8f53902`
2. Environments → Inventory-Dev
3. **INVENTORY_ID** = Paste ID

**📸 Chụp Ảnh:**
- File: `03_get_all_inventories.png`

---

### ✅ REQUEST 4️⃣: GET INVENTORY BY ID

**Mở request:** **"4. Get Inventory by ID"**

**Kiểm tra:**
- **Method**: GET ✓
- **URL**: `http://localhost:3000/api/v1/inventory/{{INVENTORY_ID}}` ✓

**Thực hiện:**
1. Click **"Send"**

**✨ Response Mong Đợi (Status 200 OK):**
```json
{
  "_id": "69b8f3ecc8edbdcfa8f53902",
  "product": {
    "_id": "69b8f3ecc8edbdcfa8f538fe",
    "title": "Laptop Dell XPS",
    "price": 1200,
    "description": "High performance laptop",
    "category": "69b8f3ecc8edbdcfa8f538fc"
  },
  "stock": 0,
  "reserved": 0,
  "soldCount": 0,
  "createdAt": "2026-03-17T06:25:48.909Z",
  "updatedAt": "2026-03-17T06:25:49.002Z",
  "__v": 0
}
```

**📸 Chụp Ảnh:**
- Caption: "Product info fully populated/joined"
- File: `04_get_inventory_by_id.png`

---

### ✅ REQUEST 5️⃣: ADD STOCK (+10)

**Mở request:** **"5. Add Stock (+10)"**

**Kiểm tra:**
- **Method**: POST ✓
- **URL**: `http://localhost:3000/api/v1/inventory/add-stock` ✓
- **Body**:
```json
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 10
}
```

**Thực hiện:**
1. Click **"Send"**

**✨ Response Mong Đợi (Status 200 OK):**
```json
{
  "message": "Add stock thanh cong",
  "inventory": {
    "_id": "69b8f3ecc8edbdcfa8f53902",
    "product": "69b8f3ecc8edbdcfa8f538fe",
    "stock": 10,
    "reserved": 0,
    "soldCount": 0,
    "createdAt": "2026-03-17T06:25:48.909Z",
    "updatedAt": "2026-03-17T06:25:48.964Z",
    "__v": 0
  }
}
```

**✅ Kiểm tra:**
- `stock` = **10** (tăng từ 0) ✓

**📸 Chụp Ảnh:**
- Caption: "Stock increased: 0 → 10"
- File: `05_add_stock.png`

---

### ✅ REQUEST 6️⃣: REMOVE STOCK (-5)

**Mở request:** **"6. Remove Stock (-5)"**

**Kiểm tra:**
- **Method**: POST ✓
- **URL**: `http://localhost:3000/api/v1/inventory/remove-stock` ✓
- **Body**:
```json
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 5
}
```

**Thực hiện:**
1. Click **"Send"**

**✨ Response Mong Đợi (Status 200 OK):**
```json
{
  "message": "Remove stock thanh cong",
  "inventory": {
    "_id": "69b8f3ecc8edbdcfa8f53902",
    "product": "69b8f3ecc8edbdcfa8f538fe",
    "stock": 5,
    "reserved": 0,
    "soldCount": 0,
    "createdAt": "2026-03-17T06:25:48.909Z",
    "updatedAt": "2026-03-17T06:25:48.980Z",
    "__v": 0
  }
}
```

**✅ Kiểm tra:**
- `stock` = **5** (giảm từ 10) ✓

**📸 Chụp Ảnh:**
- Caption: "Stock decreased: 10 → 5"
- File: `06_remove_stock.png`

---

### ✅ REQUEST 7️⃣: RESERVATION (+3)

**Mở request:** **"7. Reservation (+3)"**

**Kiểm tra:**
- **Method**: POST ✓
- **URL**: `http://localhost:3000/api/v1/inventory/reservation` ✓
- **Body**:
```json
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 3
}
```

**Thực hiện:**
1. Click **"Send"**

**✨ Response Mong Đợi (Status 200 OK):**
```json
{
  "message": "Dat hang thanh cong",
  "inventory": {
    "_id": "69b8f3ecc8edbdcfa8f53902",
    "product": "69b8f3ecc8edbdcfa8f538fe",
    "stock": 2,
    "reserved": 3,
    "soldCount": 0,
    "createdAt": "2026-03-17T06:25:48.909Z",
    "updatedAt": "2026-03-17T06:25:48.992Z",
    "__v": 0
  }
}
```

**✅ Kiểm tra:**
- `stock` = **2** (giảm từ 5: 5-3=2) ✓
- `reserved` = **3** (tăng từ 0) ✓

**📸 Chụp Ảnh:**
- Caption: "Stock: 5→2, Reserved: 0→3"
- File: `07_reservation.png`

---

### ✅ REQUEST 8️⃣: SOLD (+2)

**Mở request:** **"8. Sold (+2)"**

**Kiểm tra:**
- **Method**: POST ✓
- **URL**: `http://localhost:3000/api/v1/inventory/sold` ✓
- **Body**:
```json
{
  "product": "{{PRODUCT_ID}}",
  "quantity": 2
}
```

**Thực hiện:**
1. Click **"Send"**

**✨ Response Mong Đợi (Status 200 OK):**
```json
{
  "message": "Ban hang thanh cong",
  "inventory": {
    "_id": "69b8f3ecc8edbdcfa8f53902",
    "product": "69b8f3ecc8edbdcfa8f538fe",
    "stock": 2,
    "reserved": 1,
    "soldCount": 2,
    "createdAt": "2026-03-17T06:25:48.909Z",
    "updatedAt": "2026-03-17T06:25:49.002Z",
    "__v": 0
  }
}
```

**✅ Kiểm tra:**
- `reserved` = **1** (giảm từ 3: 3-2=1) ✓
- `soldCount` = **2** (tăng từ 0) ✓
- `stock` = **2** (không đổi) ✓

**📸 Chụp Ảnh:**
- Caption: "Reserved: 3→1, SoldCount: 0→2"
- File: `08_sold.png`

---

### ✅ REQUEST 9️⃣: VERIFY FINAL STATE

**Mở request:** **"9. Verify Final State"**

**Kiểm tra:**
- **Method**: GET ✓
- **URL**: `http://localhost:3000/api/v1/inventory/{{INVENTORY_ID}}` ✓

**Thực hiện:**
1. Click **"Send"**

**✨ Response Mong Đợi (Status 200 OK):**
```json
{
  "_id": "69b8f3ecc8edbdcfa8f53902",
  "product": {
    "_id": "69b8f3ecc8edbdcfa8f538fe",
    "title": "Laptop Dell XPS",
    "price": 1200,
    "description": "High performance laptop",
    "category": "69b8f3ecc8edbdcfa8f538fc"
  },
  "stock": 2,
  "reserved": 1,
  "soldCount": 2,
  "createdAt": "2026-03-17T06:25:48.909Z",
  "updatedAt": "2026-03-17T06:25:49.002Z",
  "__v": 0
}
```

**✅ FINAL VERIFICATION:**
```
stock: 2      ✅ (Available items)
reserved: 1   ✅ (Items on order)
soldCount: 2  ✅ (Items sold)
```

**📸 Chụp Ảnh:**
- Caption: "FINAL STATE VERIFIED ✅ | Stock: 2, Reserved: 1, Sold: 2"
- File: `09_final_verification.png`

---

## 📸 BƯỚC 5: CHỤP SCREENSHOT

### 5.1 Cách Chụp Ảnh
1. **Windows**: `Print Screen` hoặc `Shift + Print Screen`
2. **Mac**: `Cmd + Shift + 4`
3. **Tool**: Snipping Tool / Screenshot Tool

### 5.2 Nội Dung Cần Chụp
- Request method & URL
- Request body (nếu POST)
- Response status code
- Response body
- Response time

### 5.3 Tạo Folder & Lưu Ảnh
```bash
# Tạo folder lưu ảnh
mkdir postman_results

# Lưu các file ảnh
01_create_category.png
02_create_product.png
03_get_all_inventories.png
04_get_inventory_by_id.png
05_add_stock.png
06_remove_stock.png
07_reservation.png
08_sold.png
09_final_verification.png
```

---

## 💾 BƯỚC 6: LƯU KẾT QUẢ VÀO GIT

### 6.1 Add Screenshots
```bash
cd d:\LAB15032026_2

# Tạo folder nếu chưa có
mkdir postman_results

# Copy tất cả ảnh vào folder
# (Sử dụng File Explorer hoặc terminal)

# Add vào git
git add postman_results/
git commit -m "docs: add Postman test screenshots for all 9 test cases"
```

### 6.2 View Git Log
```bash
git log --oneline
```

---

## ✅ CHECKLIST HOÀN THÀNH

- [ ] Tải & cài Postman
- [ ] Khởi động server: `npm start`
- [ ] Import collection: `Postman_Inventory_API.json`
- [ ] Tạo environment: `Inventory-Dev`
- [ ] Thêm 3 variables: CATEGORY_ID, PRODUCT_ID, INVENTORY_ID
- [ ] Thực hiện Request 1: Create Category → Lưu CATEGORY_ID
- [ ] Thực hiện Request 2: Create Product → Lưu PRODUCT_ID
- [ ] Thực hiện Request 3: Get All Inventories → Lưu INVENTORY_ID
- [ ] Thực hiện Request 4: Get by ID
- [ ] Thực hiện Request 5: Add Stock → Verify stock = 10
- [ ] Thực hiện Request 6: Remove Stock → Verify stock = 5
- [ ] Thực hiện Request 7: Reservation → Verify stock = 2, reserved = 3
- [ ] Thực hiện Request 8: Sold → Verify reserved = 1, soldCount = 2
- [ ] Thực hiện Request 9: Verify Final → Confirm stock=2, reserved=1, sold=2
- [ ] Chụp 9 screenshots
- [ ] Lưu vào folder `postman_results/`
- [ ] Commit lên git

---

## 📊 FLOW DIAGRAM

```
[1] Create Category
        ↓
[2] Create Product (auto inventory)
        ↓
[3] Get All Inventories (list)
        ↓
[4] Get By ID (single + join)
        ↓
[5] Add Stock (+10)
    stock: 0 → 10
        ↓
[6] Remove Stock (-5)
    stock: 10 → 5
        ↓
[7] Reservation (+3)
    stock: 5 → 2
    reserved: 0 → 3
        ↓
[8] Sold (+2)
    reserved: 3 → 1
    soldCount: 0 → 2
        ↓
[9] Verify Final ✅
    stock: 2, reserved: 1, sold: 2
```

---

## 🆘 TROUBLESHOOTING

### ❌ Lỗi: "Cannot GET /api/v1/inventory"

**Giải pháp:**
- Kiểm tra server đang chạy: `npm start`
- Kiểm tra URL đúng: `http://localhost:3000`

### ❌ Lỗi: "{{CATEGORY_ID}} không được thay thế"

**Giải pháp:**
- Kiểm tra environment đã chọn: Dropdown góc phải = "Inventory-Dev"
- Kiểm tra variable đã được thêm

### ❌ Lỗi: Duplicate key "Electronics"

**Giải pháp:**
- Database đã có dữ liệu cũ
- Cách 1: Đặt tên khác (Electronics_2, etc)
- Cách 2: Clear database trước test

---

## 📚 CÁC FILE LIÊN QUAN

- [Postman_Inventory_API.json](Postman_Inventory_API.json) - Collection
- [POSTMAN_TEST_GUIDE.md](POSTMAN_TEST_GUIDE.md) - Hướng dẫn chi tiết
- [POSTMAN_TEST_COMMANDS.md](POSTMAN_TEST_COMMANDS.md) - Các lệnh CLI
- [API_TEST_RESULTS.md](API_TEST_RESULTS.md) - Test results

---

## 🎉 HOÀN THÀNH!

Sau khi hoàn thành 9 requests trên, bạn sẽ có:
- ✅ 9 test cases đã xác nhận
- ✅ 9 screenshots
- ✅ Git commits với kết quả
- ✅ Hệ thống inventory hoạt động 100%

**Happy Testing! 🚀**
