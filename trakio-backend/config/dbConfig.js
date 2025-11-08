const dotenv = require('dotenv');
const process = require('process');
const mongoose = require('mongoose');
const myconstant = require('../constants/constants')
dotenv.config();

async function dbConnect() {
    try {
        const dbConnection = await mongoose.connect(myconstant.MONGODB_URL);
        console.log("connected to database successfully",dbConnection.connection.host);
        
    }

    catch (error) {
        console.log("error while connecting with db",error);
        process.exit(1);
    }

}

module.exports = {dbConnect}

