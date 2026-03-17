let inventoryModel = require("../schemas/inventory");
let productModel = require("../schemas/products");

module.exports = {
    // Get all inventories
    GetAllInventories: async function () {
        try {
            return await inventoryModel
                .find()
                .populate({
                    path: 'product',
                    select: 'title price description'
                });
        } catch (error) {
            throw error;
        }
    },

    // Get inventory by ID with product info
    GetInventoryById: async function (id) {
        try {
            let result = await inventoryModel
                .findById(id)
                .populate({
                    path: 'product',
                    select: 'title price description category'
                });
            if (!result) {
                return null;
            }
            return result;
        } catch (error) {
            throw error;
        }
    },

    // Add stock
    AddStock: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Quantity phai lon hon 0");
            }

            let product = await productModel.findById(productId);
            if (!product) {
                throw new Error("Product khong ton tai");
            }

            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory khong ton tai cho product nay");
            }

            inventory.stock += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw error;
        }
    },

    // Remove stock
    RemoveStock: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Quantity phai lon hon 0");
            }

            let product = await productModel.findById(productId);
            if (!product) {
                throw new Error("Product khong ton tai");
            }

            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory khong ton tai cho product nay");
            }

            if (inventory.stock < quantity) {
                throw new Error("Stock khong du. Stock hien tai: " + inventory.stock);
            }

            inventory.stock -= quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw error;
        }
    },

    // Reservation: giam stock va tang reserved
    Reservation: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Quantity phai lon hon 0");
            }

            let product = await productModel.findById(productId);
            if (!product) {
                throw new Error("Product khong ton tai");
            }

            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory khong ton tai cho product nay");
            }

            if (inventory.stock < quantity) {
                throw new Error("Stock khong du de dat hang. Stock hien tai: " + inventory.stock);
            }

            inventory.stock -= quantity;
            inventory.reserved += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw error;
        }
    },

    // Sold: giam reserved va tang soldCount
    Sold: async function (productId, quantity) {
        try {
            if (quantity <= 0) {
                throw new Error("Quantity phai lon hon 0");
            }

            let product = await productModel.findById(productId);
            if (!product) {
                throw new Error("Product khong ton tai");
            }

            let inventory = await inventoryModel.findOne({ product: productId });
            if (!inventory) {
                throw new Error("Inventory khong ton tai cho product nay");
            }

            if (inventory.reserved < quantity) {
                throw new Error("Reserved khong du de ban. Reserved hien tai: " + inventory.reserved);
            }

            inventory.reserved -= quantity;
            inventory.soldCount += quantity;
            await inventory.save();
            return inventory;
        } catch (error) {
            throw error;
        }
    },

    // Create inventory (called when creating new product)
    CreateInventory: async function (productId) {
        try {
            let product = await productModel.findById(productId);
            if (!product) {
                throw new Error("Product khong ton tai");
            }

            let newInventory = new inventoryModel({
                product: productId,
                stock: 0,
                reserved: 0,
                soldCount: 0
            });

            await newInventory.save();
            return newInventory;
        } catch (error) {
            throw error;
        }
    },

    // Delete inventory (called when deleting product)
    DeleteInventory: async function (productId) {
        try {
            let result = await inventoryModel.findOneAndDelete({ product: productId });
            return result;
        } catch (error) {
            throw error;
        }
    }
};
