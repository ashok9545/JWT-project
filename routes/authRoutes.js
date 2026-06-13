// Create and Login Routes
const {Request, request}=require('express');
const express=require('express');
const router=express.Router();
const {
    login
}=require('../Controllers/authControllers');
router.post('/login', login);
module.exports=router;