const express = require("express")
const{addProducts,listProduct,removeProduct,singleProduct}=require("../controllers/productController.js")
const productRouter=express.Router()
const upload = require("../middleware/multer.js")

productRouter.post("/add",upload.fields([{name:"image1",maxCount:1},{name:"image2",maxCount:2},{name:"image3",maxCount:3},{name:"image4",maxCount:4}]),addProducts)
productRouter.get("/list",listProduct)
productRouter.post("/remove",removeProduct)
productRouter.post("/single",singleProduct)

module.exports=productRouter
