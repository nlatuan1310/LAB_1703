var express = require('express');
var router = express.Router();
let inventoryController = require('../controllers/inventory');

// GET all inventories
router.get('/', async function (req, res, next) {
    try {
        let inventories = await inventoryController.GetAllInventories();
        res.send(inventories);
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// GET inventory by ID
router.get('/:id', async function (req, res, next) {
    try {
        let inventory = await inventoryController.GetInventoryById(req.params.id);
        if (inventory) {
            res.send(inventory);
        } else {
            res.status(404).send({ message: "Inventory ID not found" });
        }
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// POST add stock
router.post('/add-stock', async function (req, res, next) {
    try {
        let productId = req.body.product;
        let quantity = req.body.quantity;

        if (!productId || !quantity) {
            return res.status(400).send({ message: "product va quantity khong duoc rong" });
        }

        let result = await inventoryController.AddStock(productId, quantity);
        res.send({
            message: "Add stock thanh cong",
            inventory: result
        });
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// POST remove stock
router.post('/remove-stock', async function (req, res, next) {
    try {
        let productId = req.body.product;
        let quantity = req.body.quantity;

        if (!productId || !quantity) {
            return res.status(400).send({ message: "product va quantity khong duoc rong" });
        }

        let result = await inventoryController.RemoveStock(productId, quantity);
        res.send({
            message: "Remove stock thanh cong",
            inventory: result
        });
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// POST reservation
router.post('/reservation', async function (req, res, next) {
    try {
        let productId = req.body.product;
        let quantity = req.body.quantity;

        if (!productId || !quantity) {
            return res.status(400).send({ message: "product va quantity khong duoc rong" });
        }

        let result = await inventoryController.Reservation(productId, quantity);
        res.send({
            message: "Dat hang thanh cong",
            inventory: result
        });
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

// POST sold
router.post('/sold', async function (req, res, next) {
    try {
        let productId = req.body.product;
        let quantity = req.body.quantity;

        if (!productId || !quantity) {
            return res.status(400).send({ message: "product va quantity khong duoc rong" });
        }

        let result = await inventoryController.Sold(productId, quantity);
        res.send({
            message: "Ban hang thanh cong",
            inventory: result
        });
    } catch (error) {
        res.status(400).send({ message: error.message });
    }
});

module.exports = router;
