const mongoose=require('mongoose');

const connectDB=async()=>{
    try{
        const conn=await mongoose.connect(process.env.MONGO_URI);
        console.log(`DB CONNECTED: ${conn.connection.host}`);
    }
    catch(err){
        console.error(`ERROR: ${err.message}`);
        process.exit(1);
    }
};

module.exports=connectDB;