//external module 
const express=require('express');
const contactRouter = express.Router();

//core module 
const path =require('path');

//rootDir import
const rootdir=require('../utils/pathutil');

contactRouter.get('/contact-us',(req,res,next)=>{
  res.SendFile(path.join(rootdir,"views","contactform.html" ));
});

exports.module=contactRouter;
