# 🧪 POSTMAN TEST COMMANDS

## 📝 Tóm Tắt

Đây là **các lệnh đầy đủ** để test API Inventory Management trong Postman bằng **CLI (Newman)** và **GUI**.

---

## 🚀 LỆNH 1: Test Đơn Giản Nhất (Recommended)

**Chạy test toàn bộ 9 requests:**

```bash
cd d:\LAB15032026_2
newman run .\Postman_Inventory_API.json --timeout 10000
```

**Output sẽ hiển thị:**
- ✅ 9 requests được thực thi
- Response status codes
- Errors (nếu có)

---

## 🔍 LỆNH 2: Test Với Delay Giữa Các Requests

**Thêm delay 500ms giữa requests để tránh rate limit:**

```bash
newman run .\Postman_Inventory_API.json `
  --timeout 10000 `
  --delay-request 500
```

---

## 📊 LỆNH 3: Xuất Report HTML Đẹp

**Cài reporter HTML:**
```bash
npm install -g newman-reporter-html
```

**Chạy test & xuất HTML report:**
```bash
newman run .\Postman_Inventory_API.json `
  --reporters cli,html `
  --reporter-html-export test-report.html `
  --timeout 10000 `
  --delay-request 500
```

**Mở report:**
```bash
start test-report.html
```

---

## 📋 LỆNH 4: Xuất Report JSON

**Chạy test & xuất JSON report:**
```bash
newman run .\Postman_Inventory_API.json `
  --reporters cli,json `
  --reporter-json-export test-results.json `
  --timeout 10000
```

---

## 📁 LỆNH 5: Xuất Tất Cả Reports

**Chạy test & xuất cả HTML, JSON, CLI:**

```bash
mkdir -p test-results

newman run .\Postman_Inventory_API.json `
  --reporters cli,html,json `
  --reporter-html-export ./test-results/report.html `
  --reporter-json-export ./test-results/report.json `
  --timeout 10000 `
  --delay-request 500
```

---

## 🔐 LỆNH 6: Test Với Environment Variables

**Tạo file environment:**
```bash
@"
{
  "id": "inventory-env",
  "name": "Inventory-Dev",
  "values": [
    {"key": "CATEGORY_ID", "value": "", "enabled": true},
    {"key": "PRODUCT_ID", "value": "", "enabled": true},
    {"key": "INVENTORY_ID", "value": "", "enabled": true}
  ]
}
"@ | Out-File -Encoding UTF8 postman-env.json
```

**Chạy test với environment:**
```bash
newman run .\Postman_Inventory_API.json `
  -e postman-env.json `
  --timeout 10000
```

---

## 🔄 LỆNH 7: Chạy Test Lặp Lại (Iterations)

**Chạy test 3 lần:**

```bash
newman run .\Postman_Inventory_API.json `
  -n 3 `
  --timeout 10000 `
  --delay-request 500
```

---

## 📈 LỆNH 8: Test Verbose (Chi Tiết)

**Hiển thị tất cả chi tiết:**

```bash
newman run .\Postman_Inventory_API.json `
  --timeout 10000 `
  --verbose
```

---

## 🎯 LỆNH 9: Test Script Hoàn Chỉnh

**Script PowerShell kết hợp server + test:**

```bash
# Chạy server & test
$server = Start-Process npm -ArgumentList "start" -NoNewWindow -PassThru
Start-Sleep -Seconds 3

# Run test
newman run .\Postman_Inventory_API.json `
  --reporters cli,html `
  --reporter-html-export test-report.html `
  --timeout 10000 `
  --delay-request 500

# Stop server
Stop-Process -Id $server.Id -Force

# Mở report
start test-report.html
```

---

## 📲 LỆNH 10: Test Trực Tiếp PowerShell (Không Postman)

**Script tôi đã cấp từ trước:**

```bash
powershell -ExecutionPolicy Bypass -File test-api.ps1
```

**Output:** Hiển thị 9 test cases + final state

---

## 🖥️ POSTMAN GUI (Không Dùng CLI)

**Bước 1: Import Collection**
```
File → Import → Chọn Postman_Inventory_API.json
```

**Bước 2: Tạo Environment**
```
Environments → "+" → Inventory-Dev
Variables:
  CATEGORY_ID = (để trống)
  PRODUCT_ID = (để trống)
  INVENTORY_ID = (để trống)
```

**Bước 3: Chọn Environment**
```
Select: "Inventory-Dev"
```

**Bước 4: Run Collection**
```
Collection → Inventory Management API → ▶️ (Run)
```

**Bước 5: Xem Results & Chụp Ảnh**
```
- Mỗi request → Click "Send"
- Copy response IDs vào environment
- Chụp ảnh each request/response
- Lưu vào folder postman_results/
```

---

## 💾 LỆNH 11: Save Test Results

**Chạy & lưu results:**

```bash
# Tạo folder
mkdir -p postman_results

# Chạy test với reports
newman run .\Postman_Inventory_API.json `
  --reporters cli,html,json `
  --reporter-html-export postman_results/report.html `
  --reporter-json-export postman_results/report.json `
  --timeout 10000 `
  --delay-request 500 > postman_results/test-output.txt 2>&1

# Mở report HTML
start postman_results/report.html
```

---

## 🔗 LỆNH 12: Test Specific Request

**Test chỉ 1 request duy nhất:**

```bash
# Tạo collection chứa 1 request
# Hoặc dùng curl:

curl -X POST http://localhost:3000/api/v1/categories `
  -H "Content-Type: application/json" `
  -d '{"name":"Electronics","description":"Electronic products"}'

curl -X GET http://localhost:3000/api/v1/inventory

curl -X POST http://localhost:3000/api/v1/inventory/add-stock `
  -H "Content-Type: application/json" `
  -d '{"product":"PRODUCT_ID","quantity":10}'
```

---

## 🌐 LỆNH 13: Test Từ URL

**Nếu upload collection lên server:**

```bash
newman run https://example.com/postman-collection.json `
  --timeout 10000
```

---

## 📝 LỆNH 14: Test With Data File (CSV)

**Import test data từ CSV:**

```bash
# Tạo file data.csv
@"
product_id,quantity
60d5ec49c1234567890abcd1,10
60d5ec49c1234567890abcd2,5
"@ | Out-File -Encoding UTF8 data.csv

# Run test (nếu collection hỗ trợ)
newman run .\Postman_Inventory_API.json `
  -d data.csv `
  --timeout 10000
```

---

## 🎓 RECOMMENDED WORKFLOW

### Bước 1: Khởi Động Server
```bash
npm start
```

### Bước 2: Chạy Test CLI (Nhanh)
```bash
newman run .\Postman_Inventory_API.json --timeout 10000 --delay-request 500
```

### Bước 3: Nếu Muốn Xuất Report
```bash
mkdir test-results

newman run .\Postman_Inventory_API.json `
  --reporters cli,html,json `
  --reporter-html-export test-results/report.html `
  --reporter-json-export test-results/report.json
```

### Bước 4: Nếu Muốn Chụp Ảnh Postman GUI
```
1. Import collection vào Postman
2. Mở từng request
3. Click "Send"
4. Chụp ảnh response
5. Lưu vào postman_results/
```

### Bước 5: Commit Kết Quả
```bash
git add test-results/ postman_results/
git commit -m "test: add Postman test results and screenshots"
git push
```

---

## ✅ CHECKLIST TEST

- [ ] Server running (`npm start`)
- [ ] Newman installed (`npm install -g newman`)
- [ ] Run test: `newman run .\Postman_Inventory_API.json`
- [ ] Check output: All 9 requests completed
- [ ] Export reports (optional)
- [ ] Commit results to git
- [ ] Take Postman screenshots (optional)

---

## 🎉 EXPECTED OUTPUT

```
newman

Inventory Management API

→ 1. Create Category
  POST http://localhost:3000/api/v1/categories [200 OK]

→ 2. Create Product
  POST http://localhost:3000/api/v1/products [201 Created]

→ 3. Get All Inventories
  GET http://localhost:3000/api/v1/inventory [200 OK]

→ 4. Get Inventory by ID
  GET http://localhost:3000/api/v1/inventory/:id [200 OK]

→ 5. Add Stock (+10)
  POST http://localhost:3000/api/v1/inventory/add-stock [200 OK]

→ 6. Remove Stock (-5)
  POST http://localhost:3000/api/v1/inventory/remove-stock [200 OK]

→ 7. Reservation (+3)
  POST http://localhost:3000/api/v1/inventory/reservation [200 OK]

→ 8. Sold (+2)
  POST http://localhost:3000/api/v1/inventory/sold [200 OK]

→ 9. Verify Final State
  GET http://localhost:3000/api/v1/inventory/:id [200 OK]

┌─────────────────────────┬──────────┬──────────┐
│                         │ executed │ passed   │
├─────────────────────────┼──────────┼──────────┤
│              iterations │        1 │        1 │
├─────────────────────────┼──────────┼──────────┤
│                requests │        9 │        9 │ ✅ ALL PASSED
├─────────────────────────┴──────────┴──────────┤
│ total run duration: 5.2s                      │
└───────────────────────────────────────────────┘
```

---

## 📞 Troubleshooting

**Lỗi: ECONNREFUSED**
→ Server không chạy: `npm start`

**Lỗi: Duplicate key**
→ Clear database trước chạy test

**Lỗi: Timeout**
→ Tăng timeout: `--timeout 20000`

---

## 📚 Tài Liệu Thêm
- Postman Collection: `Postman_Inventory_API.json`
- Test Guide: `POSTMAN_TEST_GUIDE.md`
- Screenshots Guide: `POSTMAN_SCREENSHOTS_GUIDE.md`
- Test Results: `API_TEST_RESULTS.md`
