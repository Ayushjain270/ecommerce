const multer = require("multer")


//i am tellin the multer where and how to stroe files
const storage= multer.diskStorage({
    destination: function (req, file, callback) {
    // Make sure this 'uploads' directory exists in your project root
    callback(null, 'uploads/');
  },
    filename:function(req,file,callback){
        callback(null,file.originalname)
    }
})

const upload = multer({storage:storage})

module.exports=upload