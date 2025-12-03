    const mongoose=require("mongoose");

    const urlSchema=new mongoose.Schema({
        shortID:{
            type:String ,
            required:true,
            unique:true
        },
        redirectURL:{
            type:String,
            required:true
        },
        // userID:{
        //     type:String
        // }
    },{timestamps:true})

    const URL=mongoose.model("shortURL",urlSchema);

    module.exports={
        URL
    }