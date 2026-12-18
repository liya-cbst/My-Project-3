import express  from 'express';
import multer from'multer';
const app = express();
const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null,'uploads/')
    },
    filename: function(req,file,cb){
    cb(null,Date. now() +'-'+ file.originalname)
    }

 })
 const upload=multer({storage:storage})
 app.post("/up-single",upload.single('fileone'),(req,res)=>{
    const file=req.file
    console.log(file)
    res.send({message:"File upload successfully"})
 })
 app.post("/up-multiple",upload.array('files'),(req,res)=>{
   
   const file =req.files
   console.log("array file:",file);
   res.send({message:"multiple files upload successfully"})
 }
)
 app.listen(4000,()=>{
    console.log("server is runnig on port 4000")
 })

 
