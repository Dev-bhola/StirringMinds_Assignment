const User=require('../models/User');
const {generateToken}=require('../utils/jwt');
const bcrypt=require('bcryptjs');

exports.register=async(req,res,next)=>{
    try{
        const {email,password}=req.body;
        if(!email || !password){
            return res.status(400).json({message:'Email and Password are required'});
        }
        const emailLower=email.toLowerCase();
        const userExists=await User.findOne({email:emailLower});
        if(userExists) return res.status(400).json({message:'User already exists'});
        const salt=await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt);
        const user=await User.create({email:emailLower,password:hashedPassword});
        res.status(201).json({
            _id:user._id,
            email:user.email,
            token:generateToken(user._id)
        })

    }
    catch(err){
        next(err);
    }
}

exports.login = async (req, res,next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and Password are required" });
    }
    const emailLower=email.toLowerCase();
    const user = await User.findOne({ email:emailLower }).select('+password');
    if(!user) return res.status(400).json({ message: 'Invalid email or password' });
    const isMatch=await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({ message: 'Invalid email or password' });
    res.json({
        _id: user._id,
        email:user.email,
        isVerified:user.isVerified,
        token: generateToken(user._id)
    })
  } catch (err) {
    next(err);
  }
};