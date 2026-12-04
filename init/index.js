const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js"); // Points one folder up to 'models'

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
    .then(() => {
        console.log("Connected to DB successfully!");
    })
    .catch((err) => {
        console.log("DB Connection Error:", err);
    });

async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    // 1. Clear any existing listings in the database
    await Listing.deleteMany({}); 
    
    // 2. Insert the sample data array (making sure to access the .data property)
    await Listing.insertMany(initData.data); 
    
    console.log("Data was initialized successfully!");
};

// Execute the initializer function
initDB();