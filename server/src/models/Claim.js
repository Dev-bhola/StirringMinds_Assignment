const mongoose=require('mongoose');

const claimSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        index:true
    },
    dealId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Deal',
        required:true,
        index:true
    },
    status:{
        type:String,
        enum:['pending','approved',],
        default:'pending'
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})
claimSchema.index({ userId: 1, dealId: 1 }, { unique: true });
module.exports=mongoose.model('Claim',claimSchema);