const productModel = require("../models/productModel.js")
const cloudinary = require("cloudinary").v2
//function for add product
const addProducts = async(req,res)=>{
    try{
        const {name,description,price,category,subCategory,sizes,bestSeller} = req.body

        // we are extractiong the images
        const image1 = req.files.image1&&req.files.image1[0]
        const image2 = req.files.image2&&req.files.image2[0]
        const image3 = req.files.image3&&req.files.image3[0]
        const image4 = req.files.image4&&req.files.image4[0]

        //filtering out of the image which have the url and not undefined
        const images = [image1,image2,image3,image4].filter((items)=> items!== undefined)

        //we are sending the image to cloudinary for the secure url and geting the urls in the form of object
        let imageUrl = await Promise.all(
            images.map(async(item)=>{
                let result =await cloudinary.uploader.upload(item.path,{resource_type:"image"})
                return result.secure_url
            })
        )
        //no save these url of images data in the mongodb database 
        const productData = {
            name,
            description,
            category,
            price: Number(price),
            subCategory,
            bestSeller:bestSeller === "true"?true:false,
            sizes:JSON.parse(sizes),
            image:imageUrl,
            date:Date.now()
        }

        console.log(productData)

        const product = new productModel(productData)
        await product.save()

        res.json({success:true,message:"product added"})

        console.log(name, description, price, category, subCategory, sizes, bestSeller)
        res.json({success:true})

    }catch(error){
        console.log(error)
        res.status(500).json({success:false,message:error.message})
    }

}

//function for listing of product
const listProduct = async(req,res)=>{

}

//function for removing product
const removeProduct = async(req,res)=>{

}

//function for single product
const singleProduct = async(req,res)=>{

}

module.exports={
    addProducts,
    listProduct,
    removeProduct,
    singleProduct
}