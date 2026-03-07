const mongoose = require("mongoose")
let instance = null

class DB {
    constructor(){
        if(!instance){
            this.mongoConnection = null
            instance = this
        }
        return instance
    }
    async connect(options){
        try {
            let db = await mongoose.connect(options.DB_URL)
            this.mongoConnection = db
            console.log("DB Connected!")
        } catch (error) {
            console.error(error)
            process.exit(1)
        }
    }
}

module.exports = new DB()