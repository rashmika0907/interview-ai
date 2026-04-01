const mongoose = require("mongoose")
const { MONGO_URI } = require("./env")



async function connectToDB() {

    try {
        await mongoose.connect(MONGO_URI)

        console.log("Connected to Database")
    }
    catch (err) {
        console.error("Failed to connect to MongoDB")
        throw err
    }
}

module.exports = connectToDB
