let mongoose = require('mongoose');

let inventorySchema = new mongoose.Schema({
    product: {
        type: mongoose.Types.ObjectId,
        ref: 'product',
        required: [true, "product khong duoc rong"],
        unique: [true, "product da co inventory"]
    },
    stock: {
        type: Number,
        min: [0, "stock khong duoc nho hon 0"],
        default: 0
    },
    reserved: {
        type: Number,
        min: [0, "reserved khong duoc nho hon 0"],
        default: 0
    },
    soldCount: {
        type: Number,
        min: [0, "soldCount khong duoc nho hon 0"],
        default: 0
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('inventory', inventorySchema);
