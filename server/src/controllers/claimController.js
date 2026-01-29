const Claim = require("../models/Claim");
const Deal = require("../models/Deal");
const mongoose = require("mongoose");

exports.claimDeal = async (req, res, next) => {
  try {
    const { dealId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(dealId)) {
      return res.status(400).json({ message: "Invalid Deal ID" });
    }
    const deal = await Deal.findById(dealId);
    if (!deal) return res.status(404).json({ message: "Deal Not Found" });
    if (deal.isLocked && !req.user.isVerified) {
      return res.status(403).json({
        message: "Not eligible for this deal",
      });
    }
    const claim = await Claim.create({
      userId: req.user._id,
      dealId: dealId,
      status:'pending'
    });
    res.status(201).json(claim);
  } catch (err) {
    if(err.code===11000){
        return res.status(400).json({message:"Deal already claimed"})
    }
    next(err);
  }
};

exports.getMyClaims=async(req,res,next)=>{
    try{
        const claims = await Claim.find({ userId: req.user._id }).populate(
          "dealId",
          "title partnerName isLocked"
        );
        res.status(200).json(claims);
    }
    catch(err){
        next(err);
    }
}
