const mongoose = require("mongoose");

async function connectionDB() {
    await mongoose.connect(process.env.DATABASE_URL)

    console.log("data base is connected");

}

module.exports = { connectionDB }