const express=require('express');
const router=express.Router();
const {claimDeal,getMyClaims}=require('../controllers/claimController');
const {authMiddleware}=require('../middleware/authMiddleware')
router.use(authMiddleware);
router.post('/:dealId',claimDeal);
router.get('/me',getMyClaims);
module.exports=router;