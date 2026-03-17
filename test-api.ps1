# Test Script - Create Test Data

# 1. Create Category
Write-Host "=== Step 1: Creating Category ===" -ForegroundColor Green
$categoryBody = @{
    name = "Electronics"
    description = "Electronic products"
} | ConvertTo-Json

$categoryResponse = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/categories' `
    -Method POST `
    -ContentType 'application/json' `
    -Body $categoryBody `
    -UseBasicParsing

Write-Host "Category Response:" -ForegroundColor Cyan
$categoryResponse | ConvertTo-Json | Write-Host
$categoryId = $categoryResponse._id
Write-Host "Saved Category ID: $categoryId" -ForegroundColor Yellow

# 2. Create Product
Write-Host "`n=== Step 2: Creating Product ===" -ForegroundColor Green
$productBody = @{
    title = "Laptop Dell XPS"
    price = 1200
    description = "High performance laptop"
    category = $categoryId
    images = @("https://i.imgur.com/ZANVnHE.jpeg")
} | ConvertTo-Json

$productResponse = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/products' `
    -Method POST `
    -ContentType 'application/json' `
    -Body $productBody `
    -UseBasicParsing

Write-Host "Product Response:" -ForegroundColor Cyan
$productResponse | ConvertTo-Json | Write-Host
$productId = $productResponse._id
Write-Host "Saved Product ID: $productId" -ForegroundColor Yellow

# 3. Get All Inventories
Write-Host "`n=== Step 3: Get All Inventories ===" -ForegroundColor Green
$inventoriesResponse = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/inventory' `
    -Method GET `
    -UseBasicParsing

Write-Host "All Inventories:" -ForegroundColor Cyan
$inventoriesResponse | ConvertTo-Json | Write-Host
$inventoryId = $inventoriesResponse[0]._id
Write-Host "Saved Inventory ID: $inventoryId" -ForegroundColor Yellow

# 4. Get Inventory by ID
Write-Host "`n=== Step 4: Get Inventory by ID ===" -ForegroundColor Green
$inventoryResponse = Invoke-RestMethod -Uri "http://localhost:3000/api/v1/inventory/$inventoryId" `
    -Method GET `
    -UseBasicParsing

Write-Host "Inventory Details:" -ForegroundColor Cyan
$inventoryResponse | ConvertTo-Json | Write-Host

# 5. Add Stock (+10)
Write-Host "`n=== Step 5: Add Stock (+10) ===" -ForegroundColor Green
$addStockBody = @{
    product = $productId
    quantity = 10
} | ConvertTo-Json

$addStockResponse = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/inventory/add-stock' `
    -Method POST `
    -ContentType 'application/json' `
    -Body $addStockBody `
    -UseBasicParsing

Write-Host "Add Stock Response:" -ForegroundColor Cyan
$addStockResponse | ConvertTo-Json | Write-Host

# 6. Remove Stock (-5)
Write-Host "`n=== Step 6: Remove Stock (-5) ===" -ForegroundColor Green
$removeStockBody = @{
    product = $productId
    quantity = 5
} | ConvertTo-Json

$removeStockResponse = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/inventory/remove-stock' `
    -Method POST `
    -ContentType 'application/json' `
    -Body $removeStockBody `
    -UseBasicParsing

Write-Host "Remove Stock Response:" -ForegroundColor Cyan
$removeStockResponse | ConvertTo-Json | Write-Host

# 7. Reservation (+3)
Write-Host "`n=== Step 7: Reservation (+3) ===" -ForegroundColor Green
$reservationBody = @{
    product = $productId
    quantity = 3
} | ConvertTo-Json

$reservationResponse = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/inventory/reservation' `
    -Method POST `
    -ContentType 'application/json' `
    -Body $reservationBody `
    -UseBasicParsing

Write-Host "Reservation Response:" -ForegroundColor Cyan
$reservationResponse | ConvertTo-Json | Write-Host

# 8. Sold (+2)
Write-Host "`n=== Step 8: Sold (+2) ===" -ForegroundColor Green
$soldBody = @{
    product = $productId
    quantity = 2
} | ConvertTo-Json

$soldResponse = Invoke-RestMethod -Uri 'http://localhost:3000/api/v1/inventory/sold' `
    -Method POST `
    -ContentType 'application/json' `
    -Body $soldBody `
    -UseBasicParsing

Write-Host "Sold Response:" -ForegroundColor Cyan
$soldResponse | ConvertTo-Json | Write-Host

# 9. Verify Final State
Write-Host "`n=== Step 9: Verify Final State ===" -ForegroundColor Green
$finalResponse = Invoke-RestMethod -Uri "http://localhost:3000/api/v1/inventory/$inventoryId" `
    -Method GET `
    -UseBasicParsing

Write-Host "Final Inventory State:" -ForegroundColor Cyan
$finalResponse | ConvertTo-Json | Write-Host

Write-Host "`n=== FINAL SUMMARY ===" -ForegroundColor Yellow
Write-Host "Category ID: $categoryId" -ForegroundColor Cyan
Write-Host "Product ID: $productId" -ForegroundColor Cyan
Write-Host "Inventory ID: $inventoryId" -ForegroundColor Cyan
Write-Host "Final Stats - Stock: $($finalResponse.inventory.stock), Reserved: $($finalResponse.inventory.reserved), SoldCount: $($finalResponse.inventory.soldCount)" -ForegroundColor Green
