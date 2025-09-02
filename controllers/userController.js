const userModel = require("../models/userModel")
const validator = require("validator")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

//making of token function
const createToken = (id)=>{
    return  jwt.sign({id},process.env.JWT_SECRET)
}
//route for  user login
const loginUser= async(req,res)=>{
try{
    const{email,password}=req.body;

    if(!(email||password)){
        return res.json({success:false,message:"enter credentials"})
    }

    const user = await userModel.findOne({email})
    if(!user){
        return res.json({success:false,message:" user is not found"})
    }
   
    const isMatch = await bcrypt.compare(password,user.password)

    if(isMatch){
        const token = createToken(user._id)
        return res.json({success:true,token})
    }else{
        return res.json({success:false,message:"password is wrong"})
    }


}catch(error){
    console.log(error)
    res.json({success:false,message:error.message})

}
    



}

//route for user Register
const registerUser=async(req,res)=>{
    try{
        const {name,email,password}= req.body

        if(!(name||email||password)){
            return res.json({success:false,message:"enter credentials"})
        }

        const exists = await userModel.findOne({email})
        if(exists){
            return res.json({success:false,message:" user  already registered"})
        }

        //if email is not valid the validator will check it and return false
        if(!validator.isEmail(email)){
            return res.json({success:false , message:"please enter a valid email"})
        }
        //the password should be fo above 8 length
        if(password.length<=8){
            return res.json({success:false , message:"enter the strong password"})
        }

        //hashin user password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword  = await bcrypt.hash(password,salt)

        const newUser = new userModel({
            name,
            email,
            password:hashedPassword
        })

        const user = await newUser.save();

        //making of token
        const token = createToken(user._id)

        res.json({success:true,message:token})

    }catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }

}


//route for admin login
const adminLogin=  async(req,res)=>{

}

module.exports={
    loginUser,
    registerUser,
    adminLogin
}