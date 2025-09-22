import mongoose from "mongoose"

export const db_connect = ()=> mongoose.connect(process.env.DB_URL).then(()=>{
    console.log("database connected successfully")
}).catch(error=>{
    console.log("Error Occured => ",error.message)
})
