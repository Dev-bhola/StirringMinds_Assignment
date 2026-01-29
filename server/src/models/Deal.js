const mongoose=require('mongoose');

const dealSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true,
        index:true
    },
    partnerName:{
        type:String,
        required:true
    }
    ,
    eligibilityText:{
        type:String,
    },
    isLocked:{
        type:Boolean,
        default:false
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

module.exports=mongoose.model('Deal',dealSchema);