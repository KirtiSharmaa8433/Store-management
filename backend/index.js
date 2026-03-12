const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./productModel");

const app = express();
app.use(express.json());

/* DATABASE CONNECTION */

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log("DB Error",err));


/* POST /products -> Add product */

app.post("/products",async(req,res)=>{
 try{

   const product=new Product(req.body);

   await product.save();

   res.status(201).json(product);

 }catch(err){
   res.status(400).json({error:err.message});
 }
});


/* GET /products -> Get all products */

app.get("/products",async(req,res)=>{
 try{

   const products=await Product.find();

   res.json(products);

 }catch(err){
   res.status(500).json({error:err.message});
 }
});


/* GET /products/search?name=xyz */

app.get("/products/search",async(req,res)=>{
 try{

   const {name}=req.query;

   const products=await Product.find({
     productName:{$regex:name,$options:"i"}
   });

   res.json(products);

 }catch(err){
   res.status(500).json({error:err.message});
 }
});


/* GET /products/category?cat=xyz */

app.get("/products/category",async(req,res)=>{
 try{

   const {cat}=req.query;

   const products=await Product.find({category:cat});

   res.json(products);

 }catch(err){
   res.status(500).json({error:err.message});
 }
});


/* GET /products/:id */

app.get("/products/:id",async(req,res)=>{
 try{

   const product=await Product.findOne({productId:req.params.id});

   if(!product){
     return res.status(404).json({message:"Product not found"});
   }

   res.json(product);

 }catch(err){
   res.status(500).json({error:err.message});
 }
});


/* PUT /products/:id */

app.put("/products/:id",async(req,res)=>{
 try{

   const product=await Product.findOneAndUpdate(
     {productId:req.params.id},
     req.body,
     {new:true,runValidators:true}
   );

   if(!product){
     return res.status(404).json({message:"Product not found"});
   }

   res.json(product);

 }catch(err){
   res.status(400).json({error:err.message});
 }
});


/* DELETE /products/:id */

app.delete("/products/:id",async(req,res)=>{
 try{

   const product=await Product.findOneAndDelete({productId:req.params.id});

   if(!product){
     return res.status(404).json({message:"Product not found"});
   }

   res.json({message:"Product deleted"});

 }catch(err){
   res.status(500).json({error:err.message});
 }
});


/* START SERVER */

app.listen(process.env.PORT,()=>{
 console.log(`Server running on port ${process.env.PORT}`);
});
