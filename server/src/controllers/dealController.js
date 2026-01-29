const Deal = require("../models/Deal");
const mongoose = require("mongoose");

exports.getAllDeals = async (req, res, next) => {
  try {
    const deals = await Deal.find({});
    return res.status(200).json(deals);
  } catch (err) {
    next(err);
  }
};
exports.getDealById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({message:'Invalid Deal ID'})
    }
    const deal= await Deal.findById(id);
    if(!deal){
        return res.status(404).json({message:'Deal Not Found'});
    }
    res.status(200).json(deal);
  } catch (err) {
    next(err);
  }
};
