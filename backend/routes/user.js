const express =require ('express');
const User = require('../models/user');
const router = express.Router();

//Get /api/users?userId=abc123 ->list (optional filter by userid
router.get('/',async (req,res) =>{
    try {
    const {userId }= req.body;
    const filter = userId ?{userId}:{};
    const users = await User.find(filter).sort({createdAt:-1})
    res.json(users);
    } catch (error) {
        console.error('Error fetching users:',error.message);
        res.status(500).json({message:'Server Error'});
    }
});
//POST  /api/user -> create (optionally attach  userId to new user)
router.post ('/',async(req,res) => {
    try{
        const {fname,lname,nationalId,email,password,role,userId}= req.body;
        if (!fname || !lname || !nationalId || !email || !password || !userId){
            return res.status (400).json({message:'All fields are required'});

     const newUser = await User.create({fname,lname,nationalId,email,password,role,userId});
            res.status(201).json(newUser);
        }
    }
    catch (error){
        console.error('Error creating new user:', error.message);
        res.status(500).json({message:'Server Error'});
    }
});