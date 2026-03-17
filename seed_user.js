require('dotenv').config();
const mongoose = require('mongoose');
const userModel = require('./schemas/users');

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        let roleId = "69b6231b3de61addb401ea26"; // Hardcoded role from register logic
        let user = await userModel.findOne({ username: 'nlatuan' });
        if (!user) {
            const newUser = new userModel({
                username: 'nlatuan',
                password: 'Test@1234',
                email: 'nlatuan' + Date.now() + '@example.com',
                role: roleId
            });
            await newUser.save();
            console.log("Seeded nlatuan");
        } else {
            user.password = 'Test@1234';
            await user.save();
            console.log("Reset nlatuan password");
        }
        process.exit(0);
    } catch(e) {
        console.error(e);
        process.exit(1);
    }
}
seed();
